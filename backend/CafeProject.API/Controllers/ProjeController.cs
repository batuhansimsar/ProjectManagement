using CafeProject.Core.Interfaces;
using CafeProject.Entities.Concrete;
using Microsoft.AspNetCore.Mvc;

namespace CafeProject.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProjeController : ControllerBase
    {
        private readonly IProjeService _service;

        public ProjeController(IProjeService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetAll() => Ok(await _service.GetAllAsync());

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var proje = await _service.GetWithDetailsAsync(id);
            return proje == null ? NotFound() : Ok(proje);
        }

        [HttpGet("dashboard")]
        public async Task<IActionResult> GetDashboard() => Ok(await _service.GetDashboardStatsAsync());

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Proje proje)
        {
            var result = await _service.CreateAsync(proje);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Proje proje)
        {
            var result = await _service.UpdateAsync(id, proje);
            return result == null ? NotFound() : Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _service.DeleteAsync(id);
            return result ? NoContent() : NotFound();
        }
    }
}
