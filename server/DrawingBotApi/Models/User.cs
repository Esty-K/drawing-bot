using System;
using System.Collections.Generic;

namespace DrawingBotApi.Models;

public partial class User
{
    public int Id { get; set; }

    public string UserName { get; set; } = null!;

    public string? Password { get; set; }

    public virtual ICollection<Drawing> Drawings { get; set; } = new List<Drawing>();
}
