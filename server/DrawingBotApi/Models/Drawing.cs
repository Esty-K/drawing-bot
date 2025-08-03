using System;
using System.Collections.Generic;

namespace DrawingBotApi.Models;

public partial class Drawing
{
    public int Id { get; set; }

    public string? Title { get; set; }

    public int UserId { get; set; }

    public virtual ICollection<DrawingCommand> DrawingCommands { get; set; } = new List<DrawingCommand>();

    public virtual User User { get; set; } = null!;
}
