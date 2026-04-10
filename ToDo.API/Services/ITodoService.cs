using ToDo.API.DTOs;
using ToDo.API.Models;

namespace ToDo.API.Services;

public interface ITodoService
{
    Task<IEnumerable<TodoResponseDto>> GetAllAsync(TodoStatus status);
    Task<TodoResponseDto> GetByIdAsync(int id);
    Task<TodoResponseDto> CreateAsync(CreateTodoDto dto);
    Task<TodoResponseDto> UpdateAsync(int id, UpdateTodoDto dto);
    Task DeleteAsync(int id);
    Task<TodoResponseDto> ToggleAsync(int id);
}
