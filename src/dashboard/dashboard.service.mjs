import {
  getDailyViolationSummary,
  getOverSpeedViolationsToday,
  getOverSpeedViolationsMonthly,
  getStationSpeeds,
  getDailyViolationComparison,
  latestViolation,
} from "./dashboard.modal.mjs";

export async function getDashboardData() {
  try {
    const data = await getDailyViolationSummary();
    return { status: 200, message: "Success", data };
  } catch (error) {
    return { status: 500, message: error.message };
  }
}

export async function getViolationSummaryDaily() {
  try {
    const data = await getOverSpeedViolationsToday();
    return { status: 200, message: "Success", data };
  } catch (error) {
    return { status: 500, message: error.message };
  }
}

export async function getViolationSummaryMonthly() {
  try {
    const data = await getOverSpeedViolationsMonthly();
    return { status: 200, message: "Success", data };
  } catch (error) {
    return { status: 500, message: error.message };
  }
}

export async function getStationSpeedsService() {
  try {
    const data = await getStationSpeeds();
    return { status: 200, message: "Success", data };
  } catch (error) {
    return { status: 500, message: error.message };
  }
}

// ✅ Semua query jalan paralel — tidak sequential lagi
export async function getAllDashboardData() {
  try {
    const [data1, data2, data3, data4] = await Promise.all([
      getOverSpeedViolationsMonthly(),
      getDailyViolationSummary(),
      getDailyViolationComparison(),
      getStationSpeeds(),
    ]);

    return {
      status: 200,
      message: "Success",
      data1,
      data2,
      data3,
      data4,
    };
  } catch (error) {
    return { status: 500, message: error.message };
  }
}
