namespace PersonalWebsite.Api.DTOs;

public sealed record WritingDto(string Title, string Description, IReadOnlyList<string> Genres, string Status, int Progress, string ProgressLabel);
