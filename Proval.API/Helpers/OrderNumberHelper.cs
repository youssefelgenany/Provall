namespace Proval.API.Helpers;

public static class OrderNumberHelper
{
    public const string Prefix = "ORD-";
    public const int MinimumSequence = 250;

    public static string GenerateNext(IEnumerable<string> existingOrderNumbers)
    {
        var maxSequence = existingOrderNumbers
            .Select(ParseSequenceNumber)
            .DefaultIfEmpty(0)
            .Max();

        return Format(ResolveNextSequence(maxSequence));
    }

    public static int ResolveNextSequence(int maxExistingSequence) =>
        Math.Max(maxExistingSequence + 1, MinimumSequence);

    public static string Format(int sequence) =>
        $"{Prefix}{sequence:D6}";

    public static int ParseSequenceNumber(string orderNumber)
    {
        if (!orderNumber.StartsWith(Prefix, StringComparison.OrdinalIgnoreCase))
        {
            return 0;
        }

        var suffix = orderNumber[Prefix.Length..];
        return int.TryParse(suffix, out var sequence) ? sequence : 0;
    }
}
