using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Proval.API.Migrations
{
    /// <inheritdoc />
    public partial class RefactorInventoryDateFields : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ExpiryMonth",
                table: "ProductInventory");

            migrationBuilder.DropColumn(
                name: "ProductionMonth",
                table: "ProductInventory");

            migrationBuilder.AddColumn<int>(
                name: "ExpiryMonthNumber",
                table: "ProductInventory",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "ExpiryYear",
                table: "ProductInventory",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "ProductionMonthNumber",
                table: "ProductInventory",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "ProductionYear",
                table: "ProductInventory",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ExpiryMonthNumber",
                table: "ProductInventory");

            migrationBuilder.DropColumn(
                name: "ExpiryYear",
                table: "ProductInventory");

            migrationBuilder.DropColumn(
                name: "ProductionMonthNumber",
                table: "ProductInventory");

            migrationBuilder.DropColumn(
                name: "ProductionYear",
                table: "ProductInventory");

            migrationBuilder.AddColumn<DateOnly>(
                name: "ExpiryMonth",
                table: "ProductInventory",
                type: "date",
                nullable: false,
                defaultValue: new DateOnly(1, 1, 1));

            migrationBuilder.AddColumn<DateOnly>(
                name: "ProductionMonth",
                table: "ProductInventory",
                type: "date",
                nullable: false,
                defaultValue: new DateOnly(1, 1, 1));
        }
    }
}
