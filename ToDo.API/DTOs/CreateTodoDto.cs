namespace ToDo.API.DTOs;

public class CreateTodoDto
{
    public string Title { get; set; } = string.Empty;
    public DateTime? DueDate { get; set; }
}
