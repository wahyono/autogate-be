import crypto from "crypto";
import { spawn } from "child_process";
import { Readable } from "stream";
import { pipeline } from "stream/promises";
import prisma from "../db/index.mjs";

function parseCctvCredentials(urlCctv) {
  const parsed = new URL(urlCctv);
  return {
    username: decodeURIComponent(parsed.username || ""),
    password: decodeURIComponent(parsed.password || ""),
    host: parsed.host,
    pathname: parsed.pathname,
    search: parsed.search,
    protocol: parsed.protocol,
  };
}

function buildCleanUrl(protocol, host, pathname, search) {
  return `${protocol}//${host}${pathname}${search}`;
}

function parseDigestChallenge(header) {
  const params = {};
  const regex = /(\w+)=["']?([^"',]+)["']?/g;
  let match;
  while ((match = regex.exec(header)) !== null) {
    params[match[1]] = match[2];
  }
  return params;
}

function buildDigestAuth({ username, password, method, uri, challenge }) {
  const realm = challenge.realm || "";
  const nonce = challenge.nonce || "";
  const qop = challenge.qop?.split(",")[0]?.trim() || "auth";
  const nc = "00000001";
  const cnonce = crypto.randomBytes(8).toString("hex");
  const ha1 = crypto
    .createHash("md5")
    .update(`${username}:${realm}:${password}`)
    .digest("hex");
  const ha2 = crypto.createHash("md5").update(`${method}:${uri}`).digest("hex");
  const response = crypto
    .createHash("md5")
    .update(`${ha1}:${nonce}:${nc}:${cnonce}:${qop}:${ha2}`)
    .digest("hex");

  return `Digest username="${username}", realm="${realm}", nonce="${nonce}", uri="${uri}", algorithm=MD5, qop=${qop}, nc=${nc}, cnonce="${cnonce}", response="${response}"`;
}

async function fetchFromCamera(targetUrl) {
  const { username, password, host, pathname, search, protocol } =
    parseCctvCredentials(targetUrl);
  const uri = `${pathname}${search}`;
  const cleanUrl = buildCleanUrl(protocol, host, pathname, search);

  const basicAuth =
    username &&
    `Basic ${Buffer.from(`${username}:${password}`).toString("base64")}`;

  let response = await fetch(cleanUrl, {
    headers: basicAuth ? { Authorization: basicAuth } : {},
  });

  if (response.status === 401) {
    const wwwAuth = response.headers.get("www-authenticate") || "";
    if (wwwAuth.toLowerCase().includes("digest") && username) {
      const challenge = parseDigestChallenge(wwwAuth);
      const digestAuth = buildDigestAuth({
        username,
        password,
        method: "GET",
        uri,
        challenge,
      });
      response = await fetch(cleanUrl, {
        headers: { Authorization: digestAuth },
      });
    }
  }

  return response;
}

export function isRtspUrl(urlCctv) {
  return urlCctv?.toLowerCase().startsWith("rtsp://");
}

function getFfmpegPath() {
  return process.env.FFMPEG_PATH || "ffmpeg";
}

function proxyRtspToMjpeg(rtspUrl, req, res) {
  return new Promise((resolve, reject) => {
    const ffmpegPath = getFfmpegPath();
    const ffmpeg = spawn(
      ffmpegPath,
      [
        "-hide_banner",
        "-loglevel",
        "error",
        "-rtsp_transport",
        "tcp",
        "-i",
        rtspUrl,
        "-an",
        "-c:v",
        "mjpeg",
        "-f",
        "mpjpeg",
        "-q:v",
        "5",
        "-r",
        "15",
        "-",
      ],
      { windowsHide: true }
    );

    res.setHeader(
      "Content-Type",
      "multipart/x-mixed-replace; boundary=--ffmpeg"
    );
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    res.setHeader("Connection", "close");

    const cleanup = () => {
      if (!ffmpeg.killed) {
        ffmpeg.kill("SIGTERM");
      }
    };

    ffmpeg.stdout.pipe(res);

    ffmpeg.stderr.on("data", (chunk) => {
      console.error(`[CCTV RTSP] ${chunk.toString().trim()}`);
    });

    ffmpeg.on("error", (error) => {
      cleanup();
      if (!res.headersSent) {
        reject({
          status: 500,
          message:
            "FFmpeg tidak ditemukan. Install FFmpeg lalu set FFMPEG_PATH di backend/.env",
        });
      } else {
        res.end();
        resolve();
      }
    });

    ffmpeg.on("close", (code) => {
      if (code !== 0 && !res.headersSent) {
        reject({
          status: 500,
          message: `Gagal membuka stream RTSP (ffmpeg exit code ${code})`,
        });
      } else if (!res.writableEnded) {
        res.end();
      }
      resolve();
    });

    req.on("close", cleanup);
    res.on("close", cleanup);
  });
}

export function toSnapshotUrl(urlCctv) {
  if (urlCctv.includes("/httpPreview")) {
    return urlCctv.replace("/httpPreview", "/picture");
  }
  return urlCctv;
}

async function getStationWithCctv(stationId) {
  const station = await prisma.station.findUnique({ where: { id: stationId } });
  if (!station) {
    throw { status: 404, message: "Station not found" };
  }
  if (!station.url_cctv) {
    throw { status: 404, message: "CCTV URL not configured" };
  }
  return station;
}

export async function proxyCctvSnapshot(stationId) {
  const station = await getStationWithCctv(stationId);

  if (isRtspUrl(station.url_cctv)) {
    throw {
      status: 400,
      message: "Snapshot tidak tersedia untuk URL RTSP. Gunakan endpoint /cctv/stream.",
    };
  }

  const snapshotUrl = toSnapshotUrl(station.url_cctv);
  const response = await fetchFromCamera(snapshotUrl);

  if (!response.ok) {
    throw {
      status: response.status,
      message: `Failed to fetch CCTV snapshot (${response.status})`,
    };
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  return {
    buffer,
    contentType: response.headers.get("content-type") || "image/jpeg",
  };
}

export async function proxyCctvStream(stationId, req, res) {
  const station = await getStationWithCctv(stationId);

  if (isRtspUrl(station.url_cctv)) {
    return proxyRtspToMjpeg(station.url_cctv, req, res);
  }

  const response = await fetchFromCamera(station.url_cctv);

  if (!response.ok) {
    throw {
      status: response.status,
      message: `Failed to fetch CCTV stream (${response.status})`,
    };
  }

  res.setHeader(
    "Content-Type",
    response.headers.get("content-type") ||
      "multipart/x-mixed-replace; boundary=--myboundary"
  );
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");

  if (response.body) {
    await pipeline(Readable.fromWeb(response.body), res);
  } else {
    res.end();
  }
}
