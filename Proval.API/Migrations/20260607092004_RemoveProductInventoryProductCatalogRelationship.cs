using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Proval.API.Migrations
{
    /// <inheritdoc />
    public partial class RemoveProductInventoryProductCatalogRelationship : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ProductInventory_ProductCatalogs_ProductCatalogId",
                table: "ProductInventory");

            migrationBuilder.DropIndex(
                name: "IX_ProductInventory_ProductCatalogId",
                table: "ProductInventory");

            migrationBuilder.DropColumn(
                name: "ProductCatalogId",
                table: "ProductInventory");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "ProductCatalogId",
                table: "ProductInventory",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateIndex(
                name: "IX_ProductInventory_ProductCatalogId",
                table: "ProductInventory",
                column: "ProductCatalogId");

            migrationBuilder.AddForeignKey(
                name: "FK_ProductInventory_ProductCatalogs_ProductCatalogId",
                table: "ProductInventory",
                column: "ProductCatalogId",
                principalTable: "ProductCatalogs",
                principalColumn: "ProductCatalogId",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
