namespace DrawingBotApi.DTO
{

        public record DrawingDTO(int UserId, string Title, List<DrawingCommandDTO> DrawingCommands);

}
