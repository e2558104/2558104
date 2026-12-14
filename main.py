{
  "nbformat": 4,
  "nbformat_minor": 0,
  "metadata": {
    "colab": {
      "provenance": [],
      "authorship_tag": "ABX9TyOj74u1QhNtrxfONHxxC2or",
      "include_colab_link": true
    },
    "kernelspec": {
      "name": "python3",
      "display_name": "Python 3"
    },
    "language_info": {
      "name": "python"
    }
  },
  "cells": [
    {
      "cell_type": "markdown",
      "metadata": {
        "id": "view-in-github",
        "colab_type": "text"
      },
      "source": [
        "<a href=\"https://colab.research.google.com/github/e2558104/2558104/blob/main/main.py\" target=\"_parent\"><img src=\"https://colab.research.google.com/assets/colab-badge.svg\" alt=\"Open In Colab\"/></a>"
      ]
    },
    {
      "cell_type": "code",
      "execution_count": 1,
      "metadata": {
        "colab": {
          "base_uri": "https://localhost:8080/"
        },
        "id": "aBKgTLts41Oi",
        "outputId": "4feb47ca-6494-4ace-f026-48d36867c501"
      },
      "outputs": [
        {
          "output_type": "stream",
          "name": "stdout",
          "text": [
            "=== 電車の快適な移動時間帯検索 ===\n",
            "利用する路線を入力してください：8:30\n",
            "開始時刻を入力してください（例：08:00）：9:30\n",
            "終了時刻を入力してください（例：09:30）：10:30\n",
            "入力結果： {'line': '8:30', 'start_time': '9:30', 'end_time': '10:30'}\n"
          ]
        }
      ],
      "source": [
        "def get_user_input():\n",
        "    print(\"=== 電車の快適な移動時間帯検索 ===\")\n",
        "\n",
        "    line = input(\"利用する路線を入力してください：\")\n",
        "    start_time = input(\"開始時刻を入力してください（例：08:00）：\")\n",
        "    end_time = input(\"終了時刻を入力してください（例：09:30）：\")\n",
        "    user_input = {\n",
        "        \"line\": line,\n",
        "        \"start_time\": start_time,\n",
        "        \"end_time\": end_time\n",
        "    }\n",
        "\n",
        "    return user_input\n",
        "\n",
        "result = get_user_input()\n",
        "print(\"入力結果：\", result)"
      ]
    }
  ]
}