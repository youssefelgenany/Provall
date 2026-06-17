using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Proval.API.Migrations
{
    /// <inheritdoc />
    public partial class RefactorTreasuryLedger : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_TreasuryTransactions_TreasuryCategories_TreasuryCategoryId",
                table: "TreasuryTransactions");

            migrationBuilder.DropTable(
                name: "TreasuryCategories");

            migrationBuilder.DropIndex(
                name: "IX_TreasuryTransactions_TreasuryCategoryId",
                table: "TreasuryTransactions");

            migrationBuilder.AddColumn<decimal>(
                name: "IncomingAmount",
                table: "TreasuryTransactions",
                type: "decimal(18,2)",
                precision: 18,
                scale: 2,
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<decimal>(
                name: "OutgoingAmount",
                table: "TreasuryTransactions",
                type: "decimal(18,2)",
                precision: 18,
                scale: 2,
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<decimal>(
                name: "BalanceAfterTransaction",
                table: "TreasuryTransactions",
                type: "decimal(18,2)",
                precision: 18,
                scale: 2,
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<string>(
                name: "Description",
                table: "TreasuryTransactions",
                type: "nvarchar(500)",
                maxLength: 500,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "ReferenceNumber",
                table: "TreasuryTransactions",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<DateTime>(
                name: "TransactionDate",
                table: "TreasuryTransactions",
                type: "datetime2",
                nullable: false,
                defaultValue: new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc));

            migrationBuilder.Sql("""
                UPDATE TreasuryTransactions
                SET IncomingAmount = CASE WHEN TransactionType = 'Deposit' THEN Amount ELSE 0 END,
                    OutgoingAmount = CASE WHEN TransactionType = 'Withdrawal' THEN Amount ELSE 0 END,
                    TransactionDate = CreatedAt,
                    ReferenceNumber = CASE
                        WHEN TransactionType = 'Deposit' THEN CONCAT('LEG-DEP-', TreasuryTransactionId)
                        ELSE CONCAT('LEG-WTH-', TreasuryTransactionId)
                    END,
                    Description = COALESCE(NULLIF(Source, ''), NULLIF(Reason, ''), 'Legacy treasury transaction')
                """);

            migrationBuilder.Sql("""
                UPDATE TreasuryTransactions
                SET TransactionType = CASE
                    WHEN TransactionType = 'Deposit' THEN 'ManualDeposit'
                    WHEN TransactionType = 'Withdrawal' THEN 'ManualWithdrawal'
                    ELSE TransactionType
                END
                """);

            migrationBuilder.Sql("""
                ;WITH OrderedTransactions AS (
                    SELECT
                        TreasuryTransactionId,
                        SUM(IncomingAmount - OutgoingAmount) OVER (
                            ORDER BY TransactionDate, TreasuryTransactionId
                            ROWS UNBOUNDED PRECEDING
                        ) AS RunningBalance
                    FROM TreasuryTransactions
                )
                UPDATE t
                SET t.BalanceAfterTransaction = o.RunningBalance
                FROM TreasuryTransactions t
                INNER JOIN OrderedTransactions o ON t.TreasuryTransactionId = o.TreasuryTransactionId
                """);

            migrationBuilder.DropColumn(
                name: "Amount",
                table: "TreasuryTransactions");

            migrationBuilder.DropColumn(
                name: "Reason",
                table: "TreasuryTransactions");

            migrationBuilder.DropColumn(
                name: "Source",
                table: "TreasuryTransactions");

            migrationBuilder.DropColumn(
                name: "TreasuryCategoryId",
                table: "TreasuryTransactions");

            migrationBuilder.CreateIndex(
                name: "IX_TreasuryTransactions_ReferenceNumber",
                table: "TreasuryTransactions",
                column: "ReferenceNumber");

            migrationBuilder.CreateIndex(
                name: "IX_TreasuryTransactions_TransactionDate",
                table: "TreasuryTransactions",
                column: "TransactionDate");

            migrationBuilder.CreateIndex(
                name: "IX_TreasuryTransactions_TransactionType",
                table: "TreasuryTransactions",
                column: "TransactionType");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_TreasuryTransactions_ReferenceNumber",
                table: "TreasuryTransactions");

            migrationBuilder.DropIndex(
                name: "IX_TreasuryTransactions_TransactionDate",
                table: "TreasuryTransactions");

            migrationBuilder.DropIndex(
                name: "IX_TreasuryTransactions_TransactionType",
                table: "TreasuryTransactions");

            migrationBuilder.AddColumn<decimal>(
                name: "Amount",
                table: "TreasuryTransactions",
                type: "decimal(18,2)",
                precision: 18,
                scale: 2,
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<string>(
                name: "Reason",
                table: "TreasuryTransactions",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Source",
                table: "TreasuryTransactions",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "TreasuryCategoryId",
                table: "TreasuryTransactions",
                type: "int",
                nullable: false,
                defaultValue: 1);

            migrationBuilder.Sql("""
                UPDATE TreasuryTransactions
                SET Amount = CASE WHEN IncomingAmount > 0 THEN IncomingAmount ELSE OutgoingAmount END,
                    Source = CASE WHEN IncomingAmount > 0 THEN Description ELSE NULL END,
                    Reason = CASE WHEN OutgoingAmount > 0 THEN Description ELSE NULL END,
                    TransactionType = CASE
                        WHEN TransactionType IN ('ManualDeposit', 'PaymentReceived', 'OpeningBalance') THEN 'Deposit'
                        ELSE 'Withdrawal'
                    END
                """);

            migrationBuilder.DropColumn(
                name: "BalanceAfterTransaction",
                table: "TreasuryTransactions");

            migrationBuilder.DropColumn(
                name: "Description",
                table: "TreasuryTransactions");

            migrationBuilder.DropColumn(
                name: "IncomingAmount",
                table: "TreasuryTransactions");

            migrationBuilder.DropColumn(
                name: "OutgoingAmount",
                table: "TreasuryTransactions");

            migrationBuilder.DropColumn(
                name: "ReferenceNumber",
                table: "TreasuryTransactions");

            migrationBuilder.DropColumn(
                name: "TransactionDate",
                table: "TreasuryTransactions");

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
                name: "IX_TreasuryTransactions_TreasuryCategoryId",
                table: "TreasuryTransactions",
                column: "TreasuryCategoryId");

            migrationBuilder.AddForeignKey(
                name: "FK_TreasuryTransactions_TreasuryCategories_TreasuryCategoryId",
                table: "TreasuryTransactions",
                column: "TreasuryCategoryId",
                principalTable: "TreasuryCategories",
                principalColumn: "TreasuryCategoryId",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
