export interface ApiResponse<T> {
    result: T;
    resultCode: number;
    resultMessage: string;
};

export interface TimeCreate {
    createdAt: string;
};

export interface TimeCreateUpdate {
    createdAt: string;
    updatedAt: string;
};

export interface TimeCreateUpdateCreateBy {
    createdAt: string;
    updatedAt: string;
    createdBy: string;
};

export interface PagingResponse {
    totalCount: number;
    hasNextPage: boolean;
    sPage: number;
    list: any[]; 
};

export interface IdResponse {
    id: number;
};