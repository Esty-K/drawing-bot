using AutoMapper;
using DrawingBotApi.DTO;
using DrawingBotApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Net.WebSockets;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace DrawingBotApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DrawingsController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IMapper _mapper;


        public DrawingsController(IMapper mapper,AppDbContext context)
        {
            _context = context;
            _mapper = mapper;
        }

        // POST: api/Drawings
        [HttpPost]
        public async Task<IActionResult> SaveDrawing([FromBody] DrawingDTO drawingDTO)
        {
           var drawing = _mapper.Map<DrawingDTO,Drawing>(drawingDTO);
            _context.Drawings.Add(drawing);
            await _context.SaveChangesAsync();

            return Ok(new { drawing.Id });
        }
        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetDrawingsByUser(int userId)
        {
            var drawings = await _context.Drawings
                .Where(d => d.UserId == userId)
                .Select(d => new
                {
                    d.Id,
                    d.Title
                })
                .ToListAsync();

            return Ok(drawings);
        }

        // GET: api/Drawings/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetDrawing(int id)
        {
            var drawingCommands = await _context.DrawingCommands.Where(c => c.DrawingId == id).ToListAsync();
            if (drawingCommands == null)
                return NotFound();
            return Ok(drawingCommands);
        }
    }
}