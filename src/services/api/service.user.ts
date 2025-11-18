import apiConfig from "@/config/api";
import api from "./service.api";

import type { UserResponseType } from "@/types/types.user";
import type { ApiResponse } from "@/types/types.api";

const API_VERSION = apiConfig.version;

export const getUser = async (): Promise<ApiResponse<UserResponseType>> => {
    const { data } = await api.get<ApiResponse<UserResponseType>>(`/${API_VERSION}/user`);
    return data;
}