using Microsoft.EntityFrameworkCore;
using ToDo.API.Data;
using ToDo.API.DTOs;
using ToDo.API.Models;

namespace ToDo.API.Services;

public class TodoService(AppDbContext db) : ITodoService
{
    public async Task<IEnumerable<TodoResponseDto>> GetAllAsync(TodoStatus status)
    {
        var query = db.Todos.AsQueryable();

        query = status switch
        {
            TodoStatus.Active    => query.Where(t => !t.IsCompleted),
            TodoStatus.Completed => query.Where(t => t.IsCompleted),
            _                    => query
        };

        var items = await query.OrderByDescending(t => t.CreatedAt).ToListAsync();
        return items.Select(ToDto);
    }

    public async Task<TodoResponseDto> GetByIdAsync(int id)
    {
        var item = await db.Todos.FindAsync(id)
            ?? throw new KeyNotFoundException($"Todo with id {id} was not found.");
        return ToDto(item);
    }

    public async Task<TodoResponseDto> CreateAsync(CreateTodoDto dto)
    {
        var now = DateTime.UtcNow;
        var item = new TodoItem
        {
            Title       = dto.Title.Trim(),
            DueDate     = dto.DueDate,
            IsCompleted = false,
            CreatedAt   = now,
            UpdatedAt   = now
        };

        db.Todos.Add(item);
        await db.SaveChangesAsync();
        return ToDto(item);
    }

    public async Task<TodoResponseDto> UpdateAsync(int id, UpdateTodoDto dto)
    {
        var item = await db.Todos.FindAsync(id)
            ?? throw new KeyNotFoundException($"Todo with id {id} was not found.");

        item.Title       = dto.Title.Trim();
        item.IsCompleted = dto.IsCompleted;
        item.DueDate     = dto.DueDate;
        item.UpdatedAt   = DateTime.UtcNow;

        await db.SaveChangesAsync();
        return ToDto(item);
    }

    public async Task DeleteAsync(int id)
    {
        var item = await db.Todos.FindAsync(id)
            ?? throw new KeyNotFoundException($"Todo with id {id} was not found.");

        db.Todos.Remove(item);
        await db.SaveChangesAsync();
    }

    public async Task<TodoResponseDto> ToggleAsync(int id)
    {
        var item = await db.Todos.FindAsync(id)
            ?? throw new KeyNotFoundException($"Todo with id {id} was not found.");

        item.IsCompleted = !item.IsCompleted;
        item.UpdatedAt   = DateTime.UtcNow;

        await db.SaveChangesAsync();
        return ToDto(item);
    }

    private static TodoResponseDto ToDto(TodoItem item) => new()
    {
        Id          = item.Id,
        Title       = item.Title,
        IsCompleted = item.IsCompleted,
        DueDate     = item.DueDate,
        CreatedAt   = item.CreatedAt,
        UpdatedAt   = item.UpdatedAt
    };
}
