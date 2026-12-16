using PersonalWebsite.Api.DTOs;
using PersonalWebsite.Api.Models;

namespace PersonalWebsite.Api.Services;

public interface IWritingService { IReadOnlyList<WritingDto> GetAll(); }

public sealed class WritingService : IWritingService
{
    private static readonly IReadOnlyList<Writing> Works =
    [
        new("Letters to October", "Aiovi works alongside the Resistance deep within the Expanse, a vast network of cities buried miles underground.", ["Fantasy", "Dystopian", "Underground World"], "Editing", 100, "Rough draft completed August 2026"),
        new("Summers in Tokyo: Cherry Blossoms & Pink Paste", "A new long-form fiction project currently in its early stages.", [], "In Progress", 10, "Draft progress")
    ];

    public IReadOnlyList<WritingDto> GetAll() => Works.Select(work => new WritingDto(work.Title, work.Description, work.Genres, work.Status, work.Progress, work.ProgressLabel)).ToArray();
}
