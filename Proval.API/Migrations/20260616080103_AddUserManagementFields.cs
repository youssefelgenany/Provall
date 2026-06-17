using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Proval.API.Migrations
{
    /// <inheritdoc />
    public partial class AddUserManagementFields : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "CreatedByUserName",
                table: "Users",
                type: "nvarchar(201)",
                maxLength: 201,
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "IsActive",
                table: "Users",
                type: "bit",
                nullable: false,
                defaultValue: true);

            migrationBuilder.AddColumn<DateTime>(
                name: "LastLoginAt",
                table: "Users",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Username",
                table: "Users",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.Sql("""
                UPDATE [Users]
                SET [Username] = CASE
                    WHEN CHARINDEX('@', [Email]) > 1 THEN LEFT([Email], CHARINDEX('@', [Email]) - 1)
                    ELSE CONCAT('user', CAST([UserId] AS nvarchar(20)))
                END
                WHERE [Username] = '' OR [Username] IS NULL;
                """);

            migrationBuilder.Sql("""
                WITH DuplicateUsernames AS (
                    SELECT [UserId], [Username],
                           ROW_NUMBER() OVER (PARTITION BY [Username] ORDER BY [UserId]) AS RowNum
                    FROM [Users]
                )
                UPDATE u
                SET u.[Username] = CONCAT(d.[Username], '_', CAST(d.[UserId] AS nvarchar(20)))
                FROM [Users] u
                INNER JOIN DuplicateUsernames d ON u.[UserId] = d.[UserId]
                WHERE d.RowNum > 1;
                """);

            migrationBuilder.CreateIndex(
                name: "IX_Users_Username",
                table: "Users",
                column: "Username",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Users_Username",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "CreatedByUserName",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "IsActive",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "LastLoginAt",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "Username",
                table: "Users");
        }
    }
}
