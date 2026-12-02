namespace TodoApi;

public class Todo
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public bool IsComplete { get; set; }

    public enum PriorityLevel
    {
        Low,
        Medium,
        High
    }

    public PriorityLevel? Priority { get; set; }
}