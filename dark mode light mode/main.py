from aiogram import Bot, Dispatcher, types
from aiogram.filters import CommandStart
from aiogram.types import InlineKeyboardMarkup, InlineKeyboardButton, WebAppInfo
import asyncio

bot = Bot("8281336757:AAE_y8b_4G8YmkVW0AIQafQN44CEDrCFTrQ")
dp = Dispatcher()

@dp.message(CommandStart())
async def start(message: types.Message):
    keyboard = InlineKeyboardMarkup(
        inline_keyboard=[
            [
                InlineKeyboardButton(
                    text="Открыть Web App",
                    web_app=WebAppInfo(url="https://retiringworking-bit.github.io/lasdkjhljaksdg/index.html")
                )
            ]
        ]
    )
    await message.answer("Нажми кнопку:", reply_markup=keyboard)

@dp.message()
async def handle_web_data(message: types.Message):
    if message.web_app_data:
        await message.answer(f"Данные от Web App: {message.web_app_data.data}")

asyncio.run(dp.start_polling(bot))
