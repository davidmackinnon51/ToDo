using System.Text.Json;
using FluentValidation;
using ToDo.API.Models;

namespace ToDo.API.Middleware;

public class GlobalExceptionMiddleware(RequestDelegate next, ILogger<GlobalExceptionMiddleware> logger)
{
    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await next(context);
        }
        catch (ValidationException ex)
        {
            logger.LogWarning("Validation error: {Message}", ex.Message);
            await WriteErrorAsync(context, 400, "Validation failed",
                ex.Errors.Select(e => e.ErrorMessage).ToList());
        }
        catch (KeyNotFoundException ex)
        {
            logger.LogWarning("Not found: {Message}", ex.Message);
            await WriteErrorAsync(context, 404, ex.Message);
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Unhandled exception");
            await WriteErrorAsync(context, 500, "An unexpected error occurred.");
        }
    }

    private static async Task WriteErrorAsync(HttpContext context, int status, string message,
        List<string>? errors = null)
    {
        context.Response.ContentType = "application/json";
        context.Response.StatusCode  = status;

        var response = new ErrorResponse { Status = status, Message = message, Errors = errors ?? [] };

        await context.Response.WriteAsync(
            JsonSerializer.Serialize(response, new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase
            }));
    }
}
