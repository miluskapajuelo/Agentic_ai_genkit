import "dotenv/config";
import { googleAI } from "@genkit-ai/google-genai";
import { genkit, z } from "genkit";

const ai = genkit({
  plugins: [googleAI()],
  model: googleAI.model("gemini-2.0-flash", {
    temperature: 0.8,
  }),
});

const MenuInputSchema = z.object({
  theme: z.string(),
});

const  MenuOutputSchema= z.object({formattedMenuItem :z.string()})

const OutputSchema = z.object({
dishname: z.string(),
  description: z.string()
})

export const menuSuggestionFlow = ai.defineFlow(
  {
    name: "menuSuggestionFlow",
    inputSchema: MenuInputSchema,
    outputSchema: MenuOutputSchema,
  },
  async ( input ) => {
    
    const { output } = await ai.generate({
      model: googleAI.model("gemini-2.0-flash"),
      prompt: `Invent a menu item for a ${input.theme} themed resturant`,
      output: { schema: OutputSchema },
    });

    if (output== null)  {throw new Error("Failed to generate menu suggestion");}
    return {
        formattedMenuItem: `**${output.dishname}**: ${output.description}`
    };
  }
);

async function main(){
    const menu = await menuSuggestionFlow({
        theme:"peruvian"
    })
    console.log(menu)
}

main().catch(console.error)