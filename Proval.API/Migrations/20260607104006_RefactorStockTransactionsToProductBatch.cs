using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Proval.API.Migrations
{
    /// <inheritdoc />
    public partial class RefactorStockTransactionsToProductBatch : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_StockTransactions_ProductInventory_ProductInventoryId",
                table: "StockTransactions");

            migrationBuilder.DropForeignKey(
                name: "FK_StockTransactions_Users_CreatedByUserId",
                table: "StockTransactions");

            migrationBuilder.DropIndex(
                name: "IX_StockTransactions_ProductInventoryId",
                table: "StockTransactions");

            migrationBuilder.DropColumn(
                name: "ProductInventoryId",
                table: "StockTransactions");

            migrationBuilder.RenameColumn(
                name: "CreatedByUserId",
                table: "StockTransactions",
                newName: "UserId");

            migrationBuilder.RenameIndex(
                name: "IX_StockTransactions_CreatedByUserId",
                table: "StockTransactions",
                newName: "IX_StockTransactions_UserId");

            migrationBuilder.AddColumn<int>(
                name: "ProductBatchId",
                table: "StockTransactions",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateIndex(
                name: "IX_StockTransactions_ProductBatchId",
                table: "StockTransactions",
                column: "ProductBatchId");

            migrationBuilder.AddForeignKey(
                name: "FK_StockTransactions_ProductBatches_ProductBatchId",
                table: "StockTransactions",
                column: "ProductBatchId",
                principalTable: "ProductBatches",
                principalColumn: "ProductBatchId",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_StockTransactions_Users_UserId",
                table: "StockTransactions",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "UserId",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_StockTransactions_ProductBatches_ProductBatchId",
                table: "StockTransactions");

            migrationBuilder.DropForeignKey(
                name: "FK_StockTransactions_Users_UserId",
                table: "StockTransactions");

            migrationBuilder.DropIndex(
                name: "IX_StockTransactions_ProductBatchId",
                table: "StockTransactions");

            migrationBuilder.DropColumn(
                name: "ProductBatchId",
                table: "StockTransactions");

            migrationBuilder.RenameColumn(
                name: "UserId",
                table: "StockTransactions",
                newName: "CreatedByUserId");

            migrationBuilder.RenameIndex(
                name: "IX_StockTransactions_UserId",
                table: "StockTransactions",
                newName: "IX_StockTransactions_CreatedByUserId");

            migrationBuilder.AddColumn<int>(
                name: "ProductInventoryId",
                table: "StockTransactions",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateIndex(
                name: "IX_StockTransactions_ProductInventoryId",
                table: "StockTransactions",
                column: "ProductInventoryId");

            migrationBuilder.AddForeignKey(
                name: "FK_StockTransactions_ProductInventory_ProductInventoryId",
                table: "StockTransactions",
                column: "ProductInventoryId",
                principalTable: "ProductInventory",
                principalColumn: "ProductInventoryId",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_StockTransactions_Users_CreatedByUserId",
                table: "StockTransactions",
                column: "CreatedByUserId",
                principalTable: "Users",
                principalColumn: "UserId",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
