import {tool} from "@openai/agents";
import {z} from "zod/v3";
import parseAndFormatCsvData from "@/utils/parseAndFormatCsvData";

const sumTool = tool({
  name: 'sum_tool',
  description: 'Finds the sum of all values from a given set of data.',
  parameters: z.object({
    data: z.string(),
    columns: z.array(z.string()),
  }),
  execute: async ({data, columns}) => {

    const records = parseAndFormatCsvData({data, columns});
    const sumValues: { [key: string]: number } = {};
    for (const column of columns) {
      sumValues[column] = records.reduce((acc: number, row: {
        [key: string]: unknown
      }) => acc + Number(row[column]), 0);
    }

    return `Sum values according to columns: ${JSON.stringify(sumValues)}`;
  },
});


export default sumTool;