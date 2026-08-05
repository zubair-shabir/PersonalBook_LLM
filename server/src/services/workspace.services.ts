import {
    createWorkspaceRecord,
    deleteWorkspaceRecord,
    findWorkspaceByIdAndUserId,
    findWorkspacesByUserId,
    updateWorkspaceRecord,
    type WorkspaceRecord,
} from "../repositories/workspace.repository.js";
import { NotFoundError } from "../types/app-error.js";
import type {
    CreateWorkspaceInput,
    UpdateWorkspaceInput,
} from "../validators/workspace.validator.js";


export function listWorkspacesByUser(userId: string) {
    return findWorkspacesByUserId(userId);
}


export function createWorkspaceForUser(
    userId: string,
    input: CreateWorkspaceInput,
) {
    return createWorkspaceRecord(userId, input);
}


export async function updateWorkspaceForUser(
    workspaceId: string,
    userId: string,
    input: UpdateWorkspaceInput,
) {
    await findWorkspaceByIdAndUserId(workspaceId, userId);
    return updateWorkspaceRecord(workspaceId, input);
}


export async function deleteWorkspaceForUser(
    workspaceId: string,
    userId: string,
) {
    await findWorkspaceByIdAndUserId(workspaceId, userId);

    // try {
    //     await deleteWorkspaceVectors(workspaceId);
    // } catch (error) {
    //     console.error("Failed to delete Pinecone namespace:", error);
    // }

    await deleteWorkspaceRecord(workspaceId);
}
