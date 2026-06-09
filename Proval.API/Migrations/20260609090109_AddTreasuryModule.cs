using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Proval.API.Migrations
{
    /// <inheritdoc />
    public partial class AddTreasuryModule : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "SafePinHash",
                table: "Users",
                type: "nvarchar(512)",
                maxLength: 512,
                nullable: true);

            migrationBuilder.CreateTable(
                name: "TreasuryCategories",
                columns: table => new
                {
                    TreasuryCategoryId = table.Column<int>(type: "int", nullable: false),
                    CategoryName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    TransactionType = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TreasuryCategories", x => x.TreasuryCategoryId);
                });

            migrationBuilder.CreateTable(
                name: "TreasuryTransactions",
                columns: table => new
                {
                    TreasuryTransactionId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TransactionType = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Amount = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    TreasuryCategoryId = table.Column<int>(type: "int", nullable: false),
                    Source = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    Reason = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    Notes = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedByUserId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TreasuryTransactions", x => x.TreasuryTransactionId);
                    table.ForeignKey(
                        name: "FK_TreasuryTransactions_TreasuryCategories_TreasuryCategoryId",
                        column: x => x.TreasuryCategoryId,
                        principalTable: "TreasuryCategories",
                        principalColumn: "TreasuryCategoryId",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_TreasuryTransactions_Users_CreatedByUserId",
                        column: x => x.CreatedByUserId,
                        principalTable: "Users",
                        principalColumn: "UserId",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.InsertData(
                table: "TreasuryCategories",
                columns: new[] { "TreasuryCategoryId", "CategoryName", "TransactionType" },
                values: new object[,]
                {
                    { 1, "Client Payment", "Deposit" },
                    { 2, "Owner Deposit", "Deposit" },
                    { 3, "Investment", "Deposit" },
                    { 4, "Bank Transfer", "Deposit" },
                    { 5, "Other Income", "Deposit" },
                    { 6, "Product Purchase", "Withdrawal" },
                    { 7, "Salary", "Withdrawal" },
                    { 8, "Rent", "Withdrawal" },
                    { 9, "Electricity", "Withdrawal" },
                    { 10, "Internet", "Withdrawal" },
                    { 11, "Transportation", "Withdrawal" },
                    { 12, "Maintenance", "Withdrawal" },
                    { 13, "Marketing", "Withdrawal" },
                    { 14, "Other Expense", "Withdrawal" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_TreasuryTransactions_CreatedAt",
                table: "TreasuryTransactions",
                column: "CreatedAt");

            migrationBuilder.CreateIndex(
                name: "IX_TreasuryTransactions_CreatedByUserId",
                table: "TreasuryTransactions",
                column: "CreatedByUserId");

            migrationBuilder.CreateIndex(
                name: "IX_TreasuryTransactions_TreasuryCategoryId",
                table: "TreasuryTransactions",
                column: "TreasuryCategoryId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "TreasuryTransactions");

            migrationBuilder.DropTable(
                name: "TreasuryCategories");

            migrationBuilder.DropColumn(
                name: "SafePinHash",
                table: "Users");
        }
    }
}
