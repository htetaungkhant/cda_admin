import { tokenStorage } from '@/lib/client/token-storage';
import { env } from '@/lib/env';
import { API_ENDPOINTS } from '@/lib/shared/constants';
import type { 
  LoginCredentials, 
  LoginResponse, 
  RefreshTokenRequest, 
  RefreshTokenResponse 
} from '@/types/auth';

// Type for validation error responses
interface ValidationError {
  field?: string;
  message: string;
}

interface ErrorResponse {
  error?: string;
  message?: string;
  detail?: string;
  errors?: ValidationError[];
}

export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

class ApiClient {
  private baseURL: string;

  constructor() {
    // Use environment configuration
    this.baseURL = env.NEXT_PUBLIC_API_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const accessToken = tokenStorage.getAccessToken();

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': env.NEXT_PUBLIC_API_KEY,
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        let errorMessage = 'Request failed';
        
        try {
          const errorText = await response.text();
          
          // Try to parse as JSON to extract the error message
          if (errorText) {
            try {
              const errorJson = JSON.parse(errorText);
              
              // Handle validation errors with multiple error messages
              if (errorJson.errors && Array.isArray(errorJson.errors)) {
                const errorMessages = errorJson.errors.map((err: ValidationError) => {
                  if (err.field && err.message) {
                    return err.field ? `${err.field}: ${err.message}` : err.message;
                  }
                  return err.message || err.toString();
                });
                errorMessage = errorMessages.join(', ');
              }
              // Handle single error message formats
              else {
                const typedErrorJson = errorJson as ErrorResponse;
                errorMessage = typedErrorJson.error || typedErrorJson.message || typedErrorJson.detail || errorText;
              }
            } catch {
              // If not valid JSON, use the text as is (but clean it)
              errorMessage = errorText.replace(/^\{|\}$/g, '').replace(/"/g, '');
            }
          }
        } catch {
          // If we can't read the response, use status-based message
          errorMessage = response.status === 401 ? 'Invalid credentials' : 'Request failed';
        }
        
        throw new AppError(
          errorMessage,
          response.status
        );
      }

      return await response.json();
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError('Network error occurred', 500);
    }
  }

  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    return this.request<LoginResponse>(API_ENDPOINTS.LOGIN, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async refreshToken(refreshTokenData: RefreshTokenRequest): Promise<RefreshTokenResponse> {
    return this.request<RefreshTokenResponse>(API_ENDPOINTS.REFRESH_TOKEN, {
      method: 'POST',
      body: JSON.stringify(refreshTokenData),
    });
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint);
  }

  async post<T>(endpoint: string, data: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put<T>(endpoint: string, data: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
    });
  }
}

export const apiClient = new ApiClient();
