import {
  ActionPostResponse,
  createActionHeaders,
  ActionGetResponse,
  ActionPostRequest,
  ACTIONS_CORS_HEADERS,
} from "@solana/actions";
import {
  clusterApiUrl,
  Connection,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";

// Standard headers for Solana Actions
const headers = createActionHeaders();

export const GET = async (req: Request) => {
  const payload: ActionGetResponse = {
    title: "Tip Daniel Zamyatin",
    icon: "https://github.com/ViVaLaDaniel.png",
    description: "Support my Open Source work in the Solana ecosystem by sending a small tip.",
    label: "Send Tip",
    links: {
      actions: [
        {
          label: "Send 0.1 SOL",
          href: "/api/actions/tip?amount=0.1",
        },
        {
          label: "Send 0.5 SOL",
          href: "/api/actions/tip?amount=0.5",
        },
        {
          label: "Send 1 SOL",
          href: "/api/actions/tip?amount=1",
        },
      ],
    },
  };

  return Response.json(payload, { headers: ACTIONS_CORS_HEADERS });
};

// DO NOT FORGET TO OVERRIDE THE OPTIONS METHOD OR USE ACTIONS_CORS_HEADERS
export const OPTIONS = GET;

export const POST = async (req: Request) => {
  try {
    const url = new URL(req.url);
    const amount = parseFloat(url.searchParams.get("amount") || "0.1");
    const body: ActionPostRequest = await req.json();

    let account: PublicKey;
    try {
      account = new PublicKey(body.account);
    } catch (err) {
      return new Response('Invalid "account" provided', {
        status: 400,
        headers: ACTIONS_CORS_HEADERS,
      });
    }

    const connection = new Connection(clusterApiUrl("mainnet-beta"));
    const toPubkey = new PublicKey("CoCG7etvuHCsbJaqr2TNmVomKGv7oyAysNmMLGqcAywJ");

    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: account,
        toPubkey: toPubkey,
        lamports: amount * 1_000_000_000,
      })
    );

    // Set the relevant transaction fields
    transaction.feePayer = account;
    transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;

    const payload: ActionPostResponse = {
      transaction: transaction
        .serialize({
          requireAllSignatures: false,
          verifySignatures: false,
        })
        .toString("base64"),
      message: `Thanks for the ${amount} SOL tip!`,
    };

    return Response.json(payload, { headers: ACTIONS_CORS_HEADERS });
  } catch (err) {
    console.error(err);
    return new Response("An unknown error occurred", {
      status: 500,
      headers: ACTIONS_CORS_HEADERS,
    });
  }
};
