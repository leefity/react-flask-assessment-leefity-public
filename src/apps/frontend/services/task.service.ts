import { JsonObject } from 'frontend/types/common-types';
import { ApiError, ApiResponse } from 'frontend/types/service-response';
import APIService from 'frontend/services/api.service';
import { getAccessTokenFromStorage } from 'frontend/utils/storage-util';
import { Task } from '../types/task';
import { Comment } from '../types/comment';

export default class TaskService extends APIService {
  getTasks = async (): Promise<ApiResponse<Task[]>> => {
    try {
      const token = getAccessTokenFromStorage();
      if (!token) {
        throw new Error('Access token not found');
      }
      const headers = { Authorization: `Bearer ${token.token}` };
      const resp = await this.apiClient.get<JsonObject[]>(`/accounts/${token.accountId}/tasks`, {
        headers,
      });
      return new ApiResponse(resp.data as unknown as Task[]);
    } catch (err: any) {
      const apiError = err?.response?.data
        ? new ApiError(err.response.data)
        : new ApiError({
            code: 'network_error',
            httpStatusCode: 0,
            message: err?.message || 'Network error',
          });
      return new ApiResponse<Task[]>(undefined, apiError);
    }
  };

  createTask = async (
    title: string,
    description?: string,
  ): Promise<ApiResponse<Task>> => {
    try {
      const token = getAccessTokenFromStorage();
      if (!token) {
        throw new Error('Access token not found');
      }
      const headers = { Authorization: `Bearer ${token.token}` };
      const resp = await this.apiClient.post<JsonObject>(
        `/accounts/${token.accountId}/tasks`,
        { title, description },
        { headers },
      );
      return new ApiResponse(resp.data as unknown as Task);
    } catch (err: any) {
      const apiError = err?.response?.data
        ? new ApiError(err.response.data)
        : new ApiError({
            code: 'network_error',
            httpStatusCode: 0,
            message: err?.message || 'Network error',
          });
      return new ApiResponse<Task>(undefined, apiError);
    }
  };

  getComments = async (taskId: string): Promise<ApiResponse<Comment[]>> => {
    try {
      const token = getAccessTokenFromStorage();
      if (!token) {
        throw new Error('Access token not found');
      }
      const headers = { Authorization: `Bearer ${token.token}` };
      const resp = await this.apiClient.get<JsonObject[]>(
        `/accounts/${token.accountId}/tasks/${taskId}/comments`,
        { headers },
      );
      return new ApiResponse(resp.data as unknown as Comment[]);
    } catch (err: any) {
      const apiError = err?.response?.data
        ? new ApiError(err.response.data)
        : new ApiError({
            code: 'network_error',
            httpStatusCode: 0,
            message: err?.message || 'Network error',
          });
      return new ApiResponse<Comment[]>(undefined, apiError);
    }
  };

  addComment = async (
    taskId: string,
    text: string,
  ): Promise<ApiResponse<Comment>> => {
    try {
      const token = getAccessTokenFromStorage();
      if (!token) {
        throw new Error('Access token not found');
      }
      const headers = { Authorization: `Bearer ${token.token}` };
      const resp = await this.apiClient.post<JsonObject>(
        `/accounts/${token.accountId}/tasks/${taskId}/comments`,
        { content: text },
        { headers },
      );
      return new ApiResponse(resp.data as unknown as Comment);
    } catch (err: any) {
      const apiError = err?.response?.data
        ? new ApiError(err.response.data)
        : new ApiError({
            code: 'network_error',
            httpStatusCode: 0,
            message: err?.message || 'Network error',
          });
      return new ApiResponse<Comment>(undefined, apiError);
    }
  };

  updateComment = async (
    commentId: string,
    content: string,
  ): Promise<ApiResponse<Comment>> => {
    try {
      const token = getAccessTokenFromStorage();
      if (!token) {
        throw new Error('Access token not found');
      }
      const headers = { Authorization: `Bearer ${token.token}` };
      const resp = await this.apiClient.put<JsonObject>(
        `/accounts/${token.accountId}/comments/${commentId}`,
        { content },
        { headers },
      );
      return new ApiResponse(resp.data as unknown as Comment);
    } catch (err: any) {
      const apiError = err?.response?.data
        ? new ApiError(err.response.data)
        : new ApiError({
            code: 'network_error',
            httpStatusCode: 0,
            message: err?.message || 'Network error',
          });
      return new ApiResponse<Comment>(undefined, apiError);
    }
  };

  deleteComment = async (commentId: string): Promise<ApiResponse<null>> => {
    try {
      const token = getAccessTokenFromStorage();
      if (!token) {
        throw new Error('Access token not found');
      }
      const headers = { Authorization: `Bearer ${token.token}` };
      await this.apiClient.delete(`/accounts/${token.accountId}/comments/${commentId}`, { headers });
      return new ApiResponse<null>(null);
    } catch (err: any) {
      const apiError = err?.response?.data
        ? new ApiError(err.response.data)
        : new ApiError({
            code: 'network_error',
            httpStatusCode: 0,
            message: err?.message || 'Network error',
          });
      return new ApiResponse<null>(undefined, apiError);
    }
  };
}
