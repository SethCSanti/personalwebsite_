namespace PersonalWebsite.Api.Models;

public sealed record Writing(string Title, string Description, IReadOnlyList<string> Genres, string Status, int Progress, string ProgressLabel);
