using DrawingBotApi.DTO;

namespace DrawingBotApi.Models
{
    public class PromptRequest
    {
        public string Prompt { get; set; }

        public List<DrawingCommandDTO> ExistingCommands { get; set; }
    }
}
