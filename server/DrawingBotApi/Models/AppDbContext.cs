using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace DrawingBotApi.Models;

public partial class AppDbContext : DbContext
{
    public AppDbContext()
    {
    }

    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Drawing> Drawings { get; set; }

    public virtual DbSet<DrawingCommand> DrawingCommands { get; set; }

    public virtual DbSet<User> Users { get; set; }

//    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
//#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
//        => optionsBuilder.UseSqlServer("Server=localhost;Database=DrawingBotDb;Trusted_Connection=True;TrustServerCertificate=True;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Drawing>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Drawings__3214EC07A08A88FB");

            entity.Property(e => e.Title).HasMaxLength(100);

            entity.HasOne(d => d.User).WithMany(p => p.Drawings)
                .HasForeignKey(d => d.UserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Drawings__UserId__5629CD9C");
        });

        modelBuilder.Entity<DrawingCommand>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__DrawingC__3214EC07A520202E");

            entity.Property(e => e.Color).HasMaxLength(30);
            entity.Property(e => e.Type).HasMaxLength(50);

            entity.HasOne(d => d.Drawing).WithMany(p => p.DrawingCommands)
                .HasForeignKey(d => d.DrawingId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__DrawingCo__Drawi__59063A47");
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Users__3214EC07809C06AC");

            entity.Property(e => e.Password).HasMaxLength(200);
            entity.Property(e => e.UserName).HasMaxLength(100);
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
