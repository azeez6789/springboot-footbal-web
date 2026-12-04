
package com.example.project.exception;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import org.springframework.web.multipart.MultipartException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MaxUploadSizeExceededException.class)
    public ResponseEntity<Map<String, String>> handleMaxUploadSizeExceeded(
            MaxUploadSizeExceededException ex) {

        Map<String, String> response = new HashMap<>();
        response.put("message", "Medical report must not exceed 5 MB.");

        return new ResponseEntity<>(response, HttpStatus.PAYLOAD_TOO_LARGE);
    }

    // Handle multipart file upload errors
    @ExceptionHandler(MultipartException.class)
    public ResponseEntity<Map<String, String>> handleMultipartException(
            MultipartException ex) {

        System.err.println("========== MULTIPART ERROR ==========");
        ex.printStackTrace();

        Throwable cause = ex.getCause();

        if (cause != null) {
            System.err.println("========== ROOT CAUSE ==========");
            cause.printStackTrace();
        }

        Map<String, String> response = new HashMap<>();
        response.put("message", "Failed to parse multipart servlet request");

        if (cause != null) {
            response.put("cause", String.valueOf(cause.getMessage()));
        }

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    // Handle other runtime errors
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, String>> handleRuntimeException(
            RuntimeException ex) {

        ex.printStackTrace();

        Map<String, String> response = new HashMap<>();
        response.put("message", ex.getMessage());

        HttpStatus status = HttpStatus.BAD_REQUEST;

        if ("Invalid Email or Password".equalsIgnoreCase(ex.getMessage())) {
            status = HttpStatus.UNAUTHORIZED;
        }

        return new ResponseEntity<>(response, status);
    }
}
