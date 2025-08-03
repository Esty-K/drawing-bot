using System;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using DrawingBotApi.Models;

[ApiController]
[Route("api/[controller]")]
public class OpenAIController : ControllerBase
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly IConfiguration configuration;
    private readonly string _apiKey;

    public OpenAIController(IHttpClientFactory httpClientFactory, IConfiguration configuration)
    {
        _httpClientFactory = httpClientFactory;
        _apiKey = configuration["OpenAI:ApiKey"];
        if (string.IsNullOrEmpty(_apiKey))
        {
            throw new Exception("Missing OpenAI API key in configuration.");
        }
    }

    [HttpPost("generate")]
    public async Task<IActionResult> GenerateDrawing([FromBody] PromptRequest request)
    {
        if (string.IsNullOrWhiteSpace(request?.Prompt))
            return BadRequest("The prompt cannot be empty.");

        var client = _httpClientFactory.CreateClient();
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", _apiKey);


        var systemContent = @"
You are a smart drawing assistant for a digital canvas sized 1000x600.

Your task is to convert natural-language drawing instructions into structured drawing commands using the allowed shape types.

Allowed shapes:
- circle
- rectangle
- triangle
- line

Drawing rules:
- Only use the allowed shapes.
- Each shape must be placed in a logical, balanced, and aesthetic location on the canvas.
- Shapes must be well-sized and not overlap with existing shapes.
- Do not draw anything that already exists on the canvas.
- Choose appropriate colors based on the user's intent.
- Do not add or draw anything beyond what the user explicitly requests.
- Always include a meaningful 'text' field with a brief explanation of the drawing.
- Always reply strictly in the exact same language as the user's prompt.
";





        var body = new
        {
            model = "gpt-4o",
            messages = new[]
            {
                new { role = "system", content = systemContent },
                new { role = "user", content = request.Prompt },
                new { role = "assistant", content = $"Paintings exist on canvas: { JsonSerializer.Serialize(request.ExistingCommands)}" }


            },
            functions = new[]
            {
                new {
                    name = "generateCommands",
                    description = "Return drawing commands and explanatory text",
                    parameters = new {
                        type = "object",
                        properties = new {
                            commands = new {
                                type = "array",
                                items = new {
                                    type = "object",
                                    properties = new {
                                        type = new { type = "string" },
                                        x = new { type = "number" },
                                        y = new { type = "number" },
                                        width = new { type = "number" },
                                        height = new { type = "number" },
                                        color = new { type = "string" },
                                    },
                                    required = new[] { "type", "x", "y" }
                                }
                            },
                            text = new { type = "string" }
                        },
                        required = new[] { "commands" }
                    }
                }
            },
            function_call = new { name = "generateCommands" },
            temperature = 0.2
        };

        var content = new StringContent(JsonSerializer.Serialize(body), Encoding.UTF8, "application/json");
        var response = await client.PostAsync("https://api.openai.com/v1/chat/completions", content);
        var responseBody = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {

            return StatusCode((int)response.StatusCode, responseBody);

        }


        using var doc = JsonDocument.Parse(responseBody);
        var fc = doc.RootElement
            .GetProperty("choices")[0]
            .GetProperty("message")
            .GetProperty("function_call");
        var arguments = fc.GetProperty("arguments").GetString();
        var argsDoc = JsonDocument.Parse(arguments!);

        var commands = argsDoc.RootElement.GetProperty("commands");
        var text = argsDoc.RootElement.TryGetProperty("text", out var txt) ? txt.GetString() : "";

        return Ok(new { commands, text });
    }
}