{
  "nbformat": 4,
  "nbformat_minor": 0,
  "metadata": {
    "colab": {
      "provenance": [],
      "authorship_tag": "ABX9TyOpHnUx2HH+VPXK9lhrOzOC",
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
        "<a href=\"https://colab.research.google.com/github/e2558104/2558104/blob/main/test_main.py\" target=\"_parent\"><img src=\"https://colab.research.google.com/assets/colab-badge.svg\" alt=\"Open In Colab\"/></a>"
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
    },
    {
      "cell_type": "code",
      "source": [
        "\n",
        "def test_get_user_input_normal(monkeypatch):\n",
        "    # 入力データを用意 / prepare input\n",
        "    inputs = iter([\"JR中央線\", \"08:00\", \"09:30\"])\n",
        "\n",
        "    monkeypatch.setattr(\n",
        "        \"builtins.input\",\n",
        "        lambda _: next(inputs)\n",
        "    )\n",
        "\n",
        "    # 関数を呼ぶ / call function\n",
        "    result = get_user_input()\n",
        "\n",
        "    # 結果を確認 / check result\n",
        "    assert result[\"line\"] == \"JR中央線\"\n",
        "    assert result[\"start_time\"] == \"08:00\"\n",
        "    assert result[\"end_time\"] == \"09:30\"\n",
        "    assert isinstance(result, dict)\n"
      ],
      "metadata": {
        "id": "G5s6BqB0Cy6w"
      },
      "execution_count": 4,
      "outputs": []
    },
    {
      "cell_type": "code",
      "source": [
        "test_get_user_input_normal"
      ],
      "metadata": {
        "colab": {
          "base_uri": "https://localhost:8080/",
          "height": 104
        },
        "id": "3oNCqNPxC5xg",
        "outputId": "7f4dcb73-8e3e-4427-ccc8-5970d9d20805"
      },
      "execution_count": 5,
      "outputs": [
        {
          "output_type": "execute_result",
          "data": {
            "text/plain": [
              "<function __main__.test_get_user_input_normal(monkeypatch)>"
            ],
            "text/html": [
              "<div style=\"max-width:800px; border: 1px solid var(--colab-border-color);\"><style>\n",
              "      pre.function-repr-contents {\n",
              "        overflow-x: auto;\n",
              "        padding: 8px 12px;\n",
              "        max-height: 500px;\n",
              "      }\n",
              "\n",
              "      pre.function-repr-contents.function-repr-contents-collapsed {\n",
              "        cursor: pointer;\n",
              "        max-height: 100px;\n",
              "      }\n",
              "    </style>\n",
              "    <pre style=\"white-space: initial; background:\n",
              "         var(--colab-secondary-surface-color); padding: 8px 12px;\n",
              "         border-bottom: 1px solid var(--colab-border-color);\"><b>test_get_user_input_normal</b><br/>def test_get_user_input_normal(monkeypatch)</pre><pre class=\"function-repr-contents function-repr-contents-collapsed\" style=\"\"><a class=\"filepath\" style=\"display:none\" href=\"#\">/tmp/ipykernel_1665/2473909990.py</a>&lt;no docstring&gt;</pre></div>"
            ]
          },
          "metadata": {},
          "execution_count": 5
        }
      ]
    },
    {
      "cell_type": "code",
      "source": [
        "!pip install pytest"
      ],
      "metadata": {
        "colab": {
          "base_uri": "https://localhost:8080/"
        },
        "id": "l6Nnpk9CDAyK",
        "outputId": "d7836d87-6f1f-49ac-bc20-94ae245ce080"
      },
      "execution_count": 6,
      "outputs": [
        {
          "output_type": "stream",
          "name": "stdout",
          "text": [
            "Requirement already satisfied: pytest in /usr/local/lib/python3.13/dist-packages (9.2.0)\n",
            "Requirement already satisfied: iniconfig>=2 in /usr/local/lib/python3.13/dist-packages (from pytest) (2.3.1)\n",
            "Requirement already satisfied: packaging>=24 in /usr/local/lib/python3.13/dist-packages (from pytest) (26.4)\n",
            "Requirement already satisfied: pluggy<2,>=1.6 in /usr/local/lib/python3.13/dist-packages (from pytest) (1.7.0)\n",
            "Requirement already satisfied: pygments>=2.15 in /usr/local/lib/python3.13/dist-packages (from pytest) (2.21.0)\n"
          ]
        }
      ]
    }
  ]
}