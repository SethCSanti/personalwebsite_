using PersonalWebsite.Api.DTOs;
using PersonalWebsite.Api.Models;

namespace PersonalWebsite.Api.Services;

public interface IProjectService { IReadOnlyList<ProjectDto> GetAll(); }

public sealed class ProjectService : IProjectService
{
    private static readonly IReadOnlyList<Project> Projects =
    [
        new("Orbital", "A real-time space exploration dashboard bringing live data together.", "https://github.com/SethCSanti/Orbital", [".NET 10", "C#", "Next.js", "TypeScript"]),
        new("Self-Watering Plant System", "An ESP32 irrigation system with threshold-based pump control.", "https://github.com/SethCSanti/SelfWateringPlantSystem", ["ESP32", "C++", "CMake", "Embedded Systems"]),
        new("Attendance HackDay", "A classroom application for attendance and student progress.", "https://github.com/PeterGrunig/Attendance-HackDay", ["Go", "PostgreSQL", "HTML", "CSS"]),
        new("Chess", "A full-stack chess application with a networked client-server architecture.", "https://github.com/SethCSanti/chess", ["Java", "Client-Server", "HTML", "JavaScript"]),
        new("Raspberry Pi Media Server", "A self-hosted media server with secure remote access.", "https://github.com/SethCSanti/Raspberry-Pi-Media-Server", ["Raspberry Pi", "Plex", "Tailscale", "Linux"])
    ];

    public IReadOnlyList<ProjectDto> GetAll() => Projects.Select(project => new ProjectDto(project.Title, project.Description, project.Url, project.Technologies)).ToArray();
}
