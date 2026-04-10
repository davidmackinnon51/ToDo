namespace ToDo.API.DTOs;

public class UpdateTodoDto
{
    public string Title { get; set; } = string.Empty;
    public bool IsCompleted { get; set; }
    public DateTime? DueDate { get; set; }
}
