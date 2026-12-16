namespace PersonalWebsite.Api.DTOs;

public sealed record ProjectDto(string Title, string Description, string Url, IReadOnlyList<string> Technologies);
