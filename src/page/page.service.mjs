import { findAllPage,createNewPage, updatePage, deletePage} from "./page.modal.mjs";

function validatePageData(data) {
    if (!data.name || typeof data.name !== 'string') {
        throw new Error('Invalid title: Title is required and must be a string.');
    }
    if (!data.url || typeof data.url !== 'string') {
        throw new Error('Invalid content: Content is required and must be a string.');
    }
}

export async function getPages() {
    let pages = await findAllPage();
    if (!pages) {
        return { message: "Item not found", status: 404 };
    }else if(pages.length === 0) {
        return { message: "Item not found", status: 404 };
    }
    return { message: "Item found", status: 200, data: pages };
}

export async function createNewPageService(data) { 
    validatePageData(data);
    return createNewPage(data);

}

export async function updatePageService(id, data) {
    validatePageData(data);
    return updatePage(id, data);
}

export async function deletePageService(id) {
    return deletePage(id);
}