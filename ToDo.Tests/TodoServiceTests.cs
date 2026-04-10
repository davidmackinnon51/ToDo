using Microsoft.EntityFrameworkCore;
using ToDo.API.Data;
using ToDo.API.DTOs;
using ToDo.API.Models;
using ToDo.API.Services;

namespace ToDo.Tests;

public class TodoServiceTests
{
    private static AppDbContext CreateDb(string name)
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(name)
            .Options;
        return new AppDbContext(options);
    }

    [Fact]
    public async Task CreateAsync_ReturnsDtoWithTrimmedTitle()
    {
        await using var db = CreateDb(nameof(CreateAsync_ReturnsDtoWithTrimmedTitle));
        var service = new TodoService(db);

        var dto = new CreateTodoDto { Title = "  Buy groceries  " };
        var result = await service.CreateAsync(dto);

        Assert.Equal("Buy groceries", result.Title);
        Assert.False(result.IsCompleted);
        Assert.True(result.Id > 0);
    }

    [Fact]
    public async Task GetByIdAsync_ThrowsKeyNotFoundException_ForMissingId()
    {
        await using var db = CreateDb(nameof(GetByIdAsync_ThrowsKeyNotFoundException_ForMissingId));
        var service = new TodoService(db);

        await Assert.ThrowsAsync<KeyNotFoundException>(() => service.GetByIdAsync(999));
    }

    [Fact]
    public async Task ToggleAsync_FlipsIsCompleted()
    {
        await using var db = CreateDb(nameof(ToggleAsync_FlipsIsCompleted));
        var service = new TodoService(db);

        var created = await service.CreateAsync(new CreateTodoDto { Title = "Test task" });
        Assert.False(created.IsCompleted);

        var toggled = await service.ToggleAsync(created.Id);
        Assert.True(toggled.IsCompleted);

        var toggledBack = await service.ToggleAsync(created.Id);
        Assert.False(toggledBack.IsCompleted);
    }

    [Fact]
    public async Task GetAllAsync_FiltersCorrectly()
    {
        await using var db = CreateDb(nameof(GetAllAsync_FiltersCorrectly));
        var service = new TodoService(db);

        var t1 = await service.CreateAsync(new CreateTodoDto { Title = "Active task" });
        var t2 = await service.CreateAsync(new CreateTodoDto { Title = "Completed task" });
        await service.ToggleAsync(t2.Id);

        var all = await service.GetAllAsync(TodoStatus.All);
        Assert.Equal(2, all.Count());

        var active = await service.GetAllAsync(TodoStatus.Active);
        Assert.Single(active);
        Assert.Equal("Active task", active.First().Title);

        var completed = await service.GetAllAsync(TodoStatus.Completed);
        Assert.Single(completed);
        Assert.Equal("Completed task", completed.First().Title);
    }

    [Fact]
    public async Task UpdateAsync_UpdatesFieldsCorrectly()
    {
        await using var db = CreateDb(nameof(UpdateAsync_UpdatesFieldsCorrectly));
        var service = new TodoService(db);

        var created = await service.CreateAsync(new CreateTodoDto { Title = "Original title" });

        var updated = await service.UpdateAsync(created.Id, new UpdateTodoDto
        {
            Title = "  Updated title  ",
            IsCompleted = true,
            DueDate = DateTime.UtcNow.AddDays(7)
        });

        Assert.Equal("Updated title", updated.Title);
        Assert.True(updated.IsCompleted);
        Assert.NotNull(updated.DueDate);
        Assert.True(updated.UpdatedAt > created.UpdatedAt);
    }

    [Fact]
    public async Task UpdateAsync_ThrowsKeyNotFoundException_ForMissingId()
    {
        await using var db = CreateDb(nameof(UpdateAsync_ThrowsKeyNotFoundException_ForMissingId));
        var service = new TodoService(db);

        await Assert.ThrowsAsync<KeyNotFoundException>(() =>
            service.UpdateAsync(999, new UpdateTodoDto { Title = "Ghost" }));
    }

    [Fact]
    public async Task DeleteAsync_RemovesItem()
    {
        await using var db = CreateDb(nameof(DeleteAsync_RemovesItem));
        var service = new TodoService(db);

        var created = await service.CreateAsync(new CreateTodoDto { Title = "To delete" });
        await service.DeleteAsync(created.Id);

        await Assert.ThrowsAsync<KeyNotFoundException>(() => service.GetByIdAsync(created.Id));
    }
}
