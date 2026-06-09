using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Proval.API.Migrations
{
    /// <inheritdoc />
    public partial class AddProductInventoryDetails : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ProductNameAr",
                table: "ProductInventory",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "ProductNameEn",
                table: "ProductInventory",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "ProductTypeId",
                table: "ProductInventory",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "ProductionCompanyAr",
                table: "ProductInventory",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "ProductionCompanyEn",
                table: "ProductInventory",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_ProductInventory_ProductTypeId",
                table: "ProductInventory",
                column: "ProductTypeId");

            migrationBuilder.AddForeignKey(
                name: "FK_ProductInventory_ProductTypes_ProductTypeId",
                table: "ProductInventory",
                column: "ProductTypeId",
                principalTable: "ProductTypes",
                principalColumn: "ProductTypeId",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ProductInventory_ProductTypes_ProductTypeId",
                table: "ProductInventory");

            migrationBuilder.DropIndex(
                name: "IX_ProductInventory_ProductTypeId",
                table: "ProductInventory");

            migrationBuilder.DropColumn(
                name: "ProductNameAr",
                table: "ProductInventory");

            migrationBuilder.DropColumn(
                name: "ProductNameEn",
                table: "ProductInventory");

            migrationBuilder.DropColumn(
                name: "ProductTypeId",
                table: "ProductInventory");

            migrationBuilder.DropColumn(
                name: "ProductionCompanyAr",
                table: "ProductInventory");

            migrationBuilder.DropColumn(
                name: "ProductionCompanyEn",
                table: "ProductInventory");
        }
    }
}
