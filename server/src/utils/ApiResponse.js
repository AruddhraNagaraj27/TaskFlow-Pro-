// src/utils/ApiResponse.js
export class ApiResponse {
  constructor(statusCode, data = null, message = 'Success') {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
    this.timestamp = new Date().toISOString();
  }

  static ok(data, message = 'Success') {
    return new ApiResponse(200, data, message);
  }

  static created(data, message = 'Created successfully') {
    return new ApiResponse(201, data, message);
  }

  static error(statusCode, message, errors = []) {
    const response = new ApiResponse(statusCode, null, message);
    if (errors.length > 0) {
      response.errors = errors;
    }
    return response;
  }
}
