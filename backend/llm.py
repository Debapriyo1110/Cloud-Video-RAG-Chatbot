from transformers import (
    AutoTokenizer,
    AutoModelForCausalLM,
    pipeline
)

MODEL_NAME = "microsoft/phi-2"

tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)

model = AutoModelForCausalLM.from_pretrained(
    MODEL_NAME
)

generator = pipeline(
    "text-generation",
    model=model,
    tokenizer=tokenizer
)


def generate_answer(prompt):

    response = generator(

        prompt,

        max_new_tokens=256,

        do_sample=False,

        temperature=0.1

    )

    return response[0]["generated_text"]