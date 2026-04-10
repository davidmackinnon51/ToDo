using FluentValidation;
using Microsoft.AspNetCore.Mvc;
using ToDo.API.DTOs;
using ToDo.API.Models;
using ToDo.API.Services;

namespace ToDo.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TodosController(ITodoService service,
    IValidator<CreateTodoDto> createValidator,
    IValidator<UpdateTodoDto> updateValidator) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] TodoStatus status = TodoStatus.All)
    {
        var items = await service.GetAllAsync(status);
        return Ok(items);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var item = await service.GetByIdAsync(id);
        return Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateTodoDto dto)
    {
        var result = await createValidator.ValidateAsync(dto);
        if (!result.IsValid)
            throw new ValidationException(result.Errors);

        var created = await service.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateTodoDto dto)
    {
        var result = await updateValidator.ValidateAsync(dto);
        if (!result.IsValid)
            throw new ValidationException(result.Errors);

        var updated = await service.UpdateAsync(id, dto);
        return Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        await service.DeleteAsync(id);
        return NoContent();
    }

    [HttpPatch("{id:int}/toggle")]
    public async Task<IActionResult> Toggle(int id)
    {
        var updated = await service.ToggleAsync(id);
        return Ok(updated);
    }
}
