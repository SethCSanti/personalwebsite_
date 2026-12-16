using Microsoft.AspNetCore.Mvc;
using PersonalWebsite.Api.DTOs;
using PersonalWebsite.Api.Services;

namespace PersonalWebsite.Api.Controllers;

[ApiController]
[Route("api/writing")]
public sealed class WritingController(IWritingService writing) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType<IReadOnlyList<WritingDto>>(StatusCodes.Status200OK)]
    public ActionResult<IReadOnlyList<WritingDto>> Get() => Ok(writing.GetAll());
}
