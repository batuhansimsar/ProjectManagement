using CafeProject.Core.Interfaces;
using CafeProject.Entities.Concrete;
using Microsoft.AspNetCore.Mvc;

namespace CafeProject.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GorevController : ControllerBase
    {
        private readonly IGorevService _service;
        public GorevController(IGorevService service) => _service = service;

        [HttpGet("proje/{projeId}")]
        public async Task<IActionResult> GetByProje(int projeId) => Ok(await _service.GetByProjeIdAsync(projeId));

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _service.GetByIdAsync(id);
            return result == null ? NotFound() : Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Gorev gorev)
        {
            var result = await _service.CreateAsync(gorev);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Gorev gorev)
        {
            var result = await _service.UpdateAsync(id, gorev);
            return result == null ? NotFound() : Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _service.DeleteAsync(id);
            return result ? NoContent() : NotFound();
        }
    }

    [ApiController]
    [Route("api/[controller]")]
    public class EkipUyesiController : ControllerBase
    {
        private readonly IEkipUyesiService _service;
        public EkipUyesiController(IEkipUyesiService service) => _service = service;

        [HttpGet("proje/{projeId}")]
        public async Task<IActionResult> GetByProje(int projeId) => Ok(await _service.GetByProjeIdAsync(projeId));

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _service.GetByIdAsync(id);
            return result == null ? NotFound() : Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] EkipUyesi ekipUyesi)
        {
            var result = await _service.CreateAsync(ekipUyesi);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] EkipUyesi ekipUyesi)
        {
            var result = await _service.UpdateAsync(id, ekipUyesi);
            return result == null ? NotFound() : Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _service.DeleteAsync(id);
            return result ? NoContent() : NotFound();
        }
    }

    [ApiController]
    [Route("api/[controller]")]
    public class ButceKalemiController : ControllerBase
    {
        private readonly IButceKalemiService _service;
        public ButceKalemiController(IButceKalemiService service) => _service = service;

        [HttpGet("proje/{projeId}")]
        public async Task<IActionResult> GetByProje(int projeId) => Ok(await _service.GetByProjeIdAsync(projeId));

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _service.GetByIdAsync(id);
            return result == null ? NotFound() : Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] ButceKalemi butceKalemi)
        {
            var result = await _service.CreateAsync(butceKalemi);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] ButceKalemi butceKalemi)
        {
            var result = await _service.UpdateAsync(id, butceKalemi);
            return result == null ? NotFound() : Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _service.DeleteAsync(id);
            return result ? NoContent() : NotFound();
        }
    }

    [ApiController]
    [Route("api/[controller]")]
    public class MilestoneController : ControllerBase
    {
        private readonly IMilestoneService _service;
        public MilestoneController(IMilestoneService service) => _service = service;

        [HttpGet("proje/{projeId}")]
        public async Task<IActionResult> GetByProje(int projeId) => Ok(await _service.GetByProjeIdAsync(projeId));

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _service.GetByIdAsync(id);
            return result == null ? NotFound() : Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Milestone milestone)
        {
            var result = await _service.CreateAsync(milestone);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Milestone milestone)
        {
            var result = await _service.UpdateAsync(id, milestone);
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
