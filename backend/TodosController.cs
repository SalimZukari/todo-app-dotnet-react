using Microsoft.AspNetCore.Mvc;

namespace TodoApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TodosController : ControllerBase
{
    private static List<Todo> _todos = new();
    private static int _nextId = 1;

    [HttpGet]
    public ActionResult<List<Todo>> GetAll() => Ok(_todos);

    [HttpPost]
    public ActionResult<Todo> Create([FromBody] Todo todo)
    {
        todo.Id = _nextId++;
        _todos.Add(todo);
        return CreatedAtAction(nameof(GetAll), todo);
    }

    [HttpDelete("{id}")]
    public ActionResult Delete(int id)
    {
        var todo = _todos.FirstOrDefault(t => t.Id == id);
        if (todo == null) return NotFound();
        _todos.Remove(todo);
        return NoContent();
    }

    [HttpPut("{id}/complete")]
    public ActionResult Complete(int id)
    {
        var todo = _todos.FirstOrDefault(t => t.Id == id);
        if (todo == null) return NotFound();
        todo.IsComplete = !todo.IsComplete;
        return NoContent();
    }

    [HttpPut("{id}/update")]

    public ActionResult Update(int id, [FromBody] Todo updatedTodo)
    {
        var todo = _todos.FirstOrDefault(t => t.Id == id);
        if (todo == null) return NotFound();
        todo.Title = updatedTodo.Title;
        return NoContent();
    }

    [HttpPut("{id}/priority")]
    public ActionResult UpdatePriority(int id, [FromBody] Todo updatedTodo)
    {
        var todo = _todos.FirstOrDefault(t => t.Id == id);
        if (todo == null) return NotFound();
        todo.Priority = updatedTodo.Priority;
        return NoContent();
    }
}