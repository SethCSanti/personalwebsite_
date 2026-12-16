namespace PersonalWebsite.Api.Models;

public sealed record Project(string Title, string Description, string Url, IReadOnlyList<string> Technologies);
