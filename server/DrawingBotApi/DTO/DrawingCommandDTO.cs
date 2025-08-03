namespace DrawingBotApi.DTO
{
    public record DrawingCommandDTO(
        string Type,
        double? X,
        double? Y,
        double? Width,
        double? Height,
        string Color
    );

}
