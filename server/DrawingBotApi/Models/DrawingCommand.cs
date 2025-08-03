using System;
using System.Collections.Generic;

namespace DrawingBotApi.Models;

public partial class DrawingCommand
{
    public int Id { get; set; }

    public int DrawingId { get; set; }

    public string Type { get; set; } = null!;

    public double? X { get; set; }

    public double? Y { get; set; }

    public double? Width { get; set; }

    public double? Height { get; set; }

    public string? Color { get; set; }

    public virtual Drawing Drawing { get; set; } = null!;
}
