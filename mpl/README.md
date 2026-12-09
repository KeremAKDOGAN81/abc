# Python Files
## 1. 01.py
This Python script demonstrates basic loop structures (`for` and `while`) and conditional divisibility checks using the modulo operator. It includes an inactive `for` loop (commented out inside a multi-line string) intended to print all multiples of 17 between 1 and 1000, followed by an active `while` loop that counts down from 100 in steps of 10 and prints numbers divisible by both 3 and 5 (`90 60 30`).
```python
"""
for i in range(1, 1001, 1):
    if i % 17 == 0 :
        print(i, end=" ")
"""

i = 100
while i > 0:
    if i % 3 == 0 and i % 5 == 0:
        print(i, end=" ")
    i = i - 10
```
## 2. 02.py
This Python script approximates the value of **Pi ($\pi$)** using the **Leibniz formula** ($1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \dots = \frac{\pi}{4}$). It runs a `for` loop for 100,000 iterations, calculating each odd-denominator fraction (`terim`), alternating its sign between positive and negative (`sign *= -1`), and adding it to a running total before multiplying the final sum by 4 to print the result (`~3.14158`).
```python
total = 0
sign = 1

for n in range(100000):
    terim = 1 / (2 * n + 1)
    total += sign * terim
    sign *= -1
pi_approximately = 4 * total
print(pi_approximately)
```
## 3. 03.py
This Python script compares the convergence speed and accuracy of two mathematical series used to approximate **Pi ($\pi$)**: the **Leibniz formula** and the **Euler (Basel) series** ($\sum \frac{1}{n^2} = \frac{\pi^2}{6}$). After printing the results of both methods at 1,000 iterations, it uses `while` loops to calculate and display the exact number of iterations each algorithm requires to reach an accuracy within `0.001` of the true value of $\pi$, highlighting Euler's faster convergence.
```python
acurate_pi = 3.141592653589


# Leibnitz
def leibnitz(n):
    pi = 0
    sign = -1
    for i in range(n + 1):
        sign *= -1
        # print(sign * 1 / (2 * i + 1))
        pi += sign * 1 / (2 * i + 1)
    return 4 * pi


# print(f" n=10, pi = {leibnitz(10)}")
# print(f" n=1000, pi = {leibnitz(1000)}")
# print(leibnitz(1000) - accurate_pi)


# Euler
def euler(n):
    pi = 0
    for i in range(1, n + 1):
        # print(1 / (i * i))
        pi += 1 / (i * i)
    return (6 * pi) ** 0.5


print(leibnitz(1000), euler(1000))

diff = 0.001
i = 1
while abs(leibnitz(i) - acurate_pi) > diff:
    i += 1
print("Leibnitz", i, diff, leibnitz(i))

i = 1
while abs(euler(i) - acurate_pi) > diff:
    i += 1
print("Euler", i, diff, euler(i))
```
## 4. 04-1.py
This Python script demonstrates how to create and modify a list. It starts with an empty list and prints its length (`0`), then generates eight random integers from 1 to 6 and appends them to the list. It prints the resulting list and uses slice notation (`[::-1]`) to print the same elements in reverse order. The commented-out `print(len(t))` line would print the list's length after the eight values have been added.
```python
import random

t = []
print(len(t))

for i in range(8):
    element = int(6 * random.random()) + 1
    t.append(element)

print(t)
# print(len(t))

print(t[::-1])
```
## 5. 04-2.py
This Python script simulates rolling three six-sided dice 100,000 times and counts how often each possible total (from 3 to 18) occurs. The list `t` stores one count for each total; `rst - 3` converts a dice total to its corresponding list index. The final loop prints each possible total alongside its frequency.
```python
import random


def main():
    random_gen = random.Random()

    t = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

    for j in range(100000):
        dice1 = random_gen.randint(1, 6)
        dice2 = random_gen.randint(1, 6)
        dice3 = random_gen.randint(1, 6)

        rst = dice1 + dice2 + dice3
        t[rst - 3] += 1

    for i in range(len(t)):
        print(i + 3, t[i])


if __name__ == "__main__":
    main()
```
## 6. 04-3.py
This Python script chooses a secret integer between 1 and 100 and repeatedly asks the user to guess it. It prints `"Too small"` or `"Too big"` when a guess is incorrect. However, when the guess is correct, neither condition runs and the `while True` loop does not stop, so the final `print(secret_num)` statement is never reached.
```python
import random

secret_num = random.randint(1, 100)
guess = 0

while True:
    guess = int(input("Try to guess: "))
    if guess < secret_num:
        print("Too small")
    elif guess > secret_num:
        print("Too big")

print(secret_num)
```

## 7. 05-1.py
This Python script compares three mathematical methods for approximating Pi (`π`) and plots their convergence over 50 iterations using Matplotlib. The Leibniz series is implemented by `leibnitz(n)`, the Euler/Basel series by `euler(n)`, and the Wallis product by `wallis(n)`. The resulting estimates are rounded to two decimal places and displayed on a line chart in red, blue, and green, respectively, with a black reference line for `Pi = 3.14`.
```python
import matplotlib.pyplot as plt


def leibnitz(n):
    L = []
    X = []
    Z = []
    s = 0
    for i in range(1, n + 1):
        s = s + 1.0 * (-1) ** (i + 1) * 4 / (2 * i - 1)
        X.append(i)
        L.append(round(s, 2))
        Z.append(3.14)
    return X, L, Z


def euler(n):
    E = []
    total = 0
    part = 0
    pi = 0
    for i in range(1, n + 1):
        part = 1.0 / (i * i)
        total += part
        pi = total * 6
        pi = pi ** (0.5)
        E.append(round(pi, 2))
    return E


def wallis(n):
    W = []
    pi = 1.0
    for i in range(1, n + 1):
        pi *= (2.0 * i) / (2.0 * i - 1) * (2.0 * i) / (2.0 * i + 1)
        W.append(round(pi * 2, 2))
    return W


rep = 50
X, L, Z = leibnitz(rep)
E = euler(rep)
W = wallis(rep)

plt.style.use("ggplot")
fig, ax = plt.subplots()
ax.plot(L, c="red", label="Leibnitz")
ax.plot(E, c="blue", label="Euler")
ax.plot(W, c="green", label="Wallis")
ax.plot(Z, c="black", label="Pi = 3.14")

ax.set_title("Aproaching to number PI", fontsize=12)
ax.set_xlabel("Number of iterrations: " + str(rep), fontsize=10)
ax.set_ylabel("Value of PI", fontsize=10)
plt.legend(bbox_to_anchor=(1, 1), ncol=1)
plt.show()
```

## 8. 05-2.py
This Python script stores a long passage in the `text` variable, then converts every character in the text into an element of a list. The code commented out with `# words = text.split()` and `# for w in words:` would instead split the passage into words and print each word separately. The active loop iterates over every character, appends it to `letters`, and finally prints the complete list.
```python
text = "The old lighthouse on the edge of the northern cliff had stood abandoned for nearly forty years, its once bright white paint peeling away to reveal the grey stone beneath, and its massive glass lens gathering thick layers of dust from the salty sea air. People in the nearby fishing village rarely spoke about it anymore, except when winter storms rattled their windows and reminded them of the nights when the beam used to sweep faithfully across the dark, treacherous waters. Julian, a young architect who had moved to the coast seeking solitude after years of exhausting city life, found himself strangely drawn to the forgotten structure during his daily walks along the rocky shore. One crisp autumn afternoon, carrying nothing more than a heavy iron key he had obtained from the local historical society and a small flashlight, he pushed open the rusted metal door at the base of the tower. The air inside smelled strongly of damp wood, cold stone, and decades of untouched silence, while a narrow spiral staircase wound upward into the shadows like the spine of a sleeping giant. Step by step, Julian climbed the echoing iron stairs, pausing occasionally to peer through the tiny, salt-crusted windows that framed the restless ocean below. When he finally reached the lantern room at the very top, the afternoon sun was just beginning to dip below the horizon, casting long golden reflections across the waves and illuminating the intricate brass gears of the ancient mechanism. On a small wooden desk beside the central pedestal lay a thick, leather-bound logbook, its pages yellowed with age yet remarkably preserved from the moisture outside. Out of curiosity, Julian opened the book to the final entry, dated November 14, 1984, expecting to find routine notes about wind speeds, barometric pressure, and passing cargo ships. Instead, the neat, slightly faded handwriting described a mysterious vessel with no running lights that had anchored just beyond the reef during a dense fog, signaling toward the tower with a rhythm that did not match any known maritime code. As the last light of day faded and the first stars began to appear over the water, Julian stood beside the silent glass lens, realizing that his quiet retreat by the sea had just turned into an unexpected mystery waiting to be solved."

# words = text.split()
# for w in words:
#     print(w)

letters = []
for letter in text:
    letters.append(letter)

print(letters)
```

## Jupyter Notebooks

### 9. `chart_types.ipynb`

This notebook demonstrates four Matplotlib chart types using example data:

- A vertical and a horizontal bar chart comparing estimated 2025 tourist counts for four countries.
- A pie chart showing an estimated revenue share across four sectors.
- A grouped bar chart comparing bronze, silver, gold, and total medal counts for five nations at the Paris 2024 Olympics.

The vertical bar chart:
```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()

Countries = ['France', 'Spain', 'USA', 'Turkey']
counts = [100, 89, 79, 60]
bar_labels = ['France', 'Spain', 'USA', 'T�rkiye']
bar_colors = ['tab:blue', 'tab:orange', 'tab:green', 'tab:red']

ax.bar(Countries, counts, label=bar_labels, color=bar_colors)
ax.set_ylabel('Number of Tourists\n(Millions)')
ax.set_title('Most Visited Countries in 2025 (Estimated)')
ax.legend(title='Countries')

plt.show()
```

The horizontal bar chart:
```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()

Countries = ['France', 'Spain', 'USA', 'Turkey']
counts = [100, 89, 79, 60]
bar_colors = ['tab:blue', 'tab:orange', 'tab:green', 'tab:red']

ax.barh(Countries, counts, color=bar_colors)
ax.invert_yaxis()
ax.set_xlabel('Number of Tourists (Millions)')
ax.set_title('Most Visited Countries in 2025 (Estimated)')

plt.show()
```

The pie chart:
```python
import matplotlib.pyplot as plt

labels = ['Services', 'Industry', 'Tourism', 'Agriculture']
sizes = [55, 22, 17, 6]
explode = (0.1, 0, 0, 0)

fig, ax = plt.subplots()
ax.pie(
    sizes,
    explode=explode,
    labels=labels,
    autopct='%1.1f%%',
    shadow=True,
    startangle=90,
    colors=['#3498db', '#2ecc71', '#e74c3c', '#f1c40f'],
)
ax.set_title("Turkey's Revenue Share by Sector (Estimated)", fontsize=14, fontweight='bold')
plt.show()
```

The grouped medal chart:
```python
import matplotlib.pyplot as plt
import numpy as np

countries = ("United States", "China", "Japan", "Australia", "France")
medal_data = {
    'Bronze': (42, 24, 13, 16, 22),
    'Silver': (44, 27, 12, 19, 26),
    'Gold': (40, 40, 20, 18, 16),
    'Total': (126, 91, 45, 53, 64),
}

x = np.arange(len(countries))
width = 0.20
multiplier = 0

fig, ax = plt.subplots(figsize=(10, 6), layout='constrained')
for medal_type, counts in medal_data.items():
    offset = width * multiplier
    rects = ax.bar(x + offset, counts, width, label=medal_type)
    ax.bar_label(rects, padding=3, fontsize=9)
    multiplier += 1

ax.set_ylabel('Number of Medals')
ax.set_title('Top 5 Nations by Medals (Paris 2024)')
ax.set_xticks(x + width * 1.5)
ax.set_xticklabels(countries)
ax.legend(loc='upper right')
ax.set_ylim(0, 140)

plt.show()
```

### 10. `frequency_of_letters.ipynb`

This notebook analyzes two stories and can display their letter-frequency distributions in English or Turkish:

- `story1` contains the English story about Margit, a clockmaker.
- `story2` contains the Turkish story about Nermin Hanım and a small bookshop.
- The user chooses `e` for the English chart, `t` for the Turkish chart, or `b` for both charts.
- Non-letter characters are ignored and all alphabet letters are included, even when a letter has no occurrences.
- The chart is sorted from the most frequent to the least frequent letter and shows frequencies as percentages.
- The notebook also finds and prints the longest word in each story.

The Turkish text is converted to uppercase using a custom `turkish_upper` function, so Turkish-specific letters such as `Ç`, `Ğ`, `I`, `İ`, `Ö`, `Ş`, and `Ü` are handled correctly. The reusable plotting function creates a blue chart for the English story and a red chart for the Turkish story.

```python
import matplotlib.pyplot as plt
import numpy as np
from collections import Counter


def turkish_upper(text):
    translation_map = {
        "i": "İ",
        "ı": "I",
        "ş": "Ş",
        "ğ": "Ğ",
        "ç": "Ç",
        "ö": "Ö",
        "ü": "Ü",
    }
    upper_text = []
    for char in text:
        upper_text.append(translation_map.get(char, char.upper()))
    return "".join(upper_text)


def find_longest_word(story):
    raw_words = story.split()
    longest = ""
    for word in raw_words:
        clean_word = word.strip('.,;:!?\"\\'*()-”“’_')
        if len(clean_word) > len(longest):
            longest = clean_word
    return longest


def plot_letter_frequency(letters_only, alphabet, title, color):
    total_letters = len(letters_only)
    letter_counts = Counter(letters_only)
    most_common = [(letter, letter_counts[letter]) for letter in alphabet]
    most_common.sort(key=lambda item: item[1], reverse=True)

    letters = [item[0] for item in most_common]
    frequencies = [(item[1] / total_letters) * 100 for item in most_common]
    x = np.arange(len(letters))

    fig, ax = plt.subplots(figsize=(10, 4))
    ax.bar(x, frequencies, width=0.6, edgecolor="white",
           linewidth=0.7, color=color)
    ax.set_xticks(x)
    ax.set_xticklabels(letters)
    ax.set_xlim(-0.5, len(letters) - 0.5)
    ax.set_ylim(0, max(frequencies) + 2)
    ax.set_title(title, fontsize=12, pad=10)
    ax.set_ylabel("Frequency (%)")
    plt.show()


choice = input(
    "Press 'e' for the English chart, 't' for the Turkish chart, or 'b' for both."
).strip().lower()

if choice == "e":
    letters_only = [char.upper() for char in story1 if char.isalpha()]
    alphabet = list("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
    plot_letter_frequency(
        letters_only,
        alphabet,
        "Frequency of All 26 Letters in 'Alder & Sons' Story (%)",
        "blue",
    )
    longest = find_longest_word(story1)
    print(f"Longest word for English text: '{longest}' ({len(longest)} characters)")

elif choice == "t":
    letters_only = [turkish_upper(char) for char in story2 if char.isalpha()]
    alphabet = list("ABCÇDEFGĞHIİJKLMNOÖPRSTUÜVYZ")
    plot_letter_frequency(
        letters_only,
        alphabet,
        "Frequency of All 29 Letters in 'Çınarlı Sokağın Kitapçısı' Story (%)",
        "red",
    )
    longest = find_longest_word(story2)
    print(f"Longest word for Turkish text: '{longest}' ({len(longest)} characters)")

elif choice == "b":
    letters_only2 = [turkish_upper(char) for char in story2 if char.isalpha()]
    alphabet2 = list("ABCÇDEFGĞHIİJKLMNOÖPRSTUÜVYZ")
    plot_letter_frequency(
        letters_only2,
        alphabet2,
        "Frequency of All 29 Letters in 'Çınarlı Sokağın Kitapçısı' Story (%)",
        "red",
    )

    letters_only1 = [char.upper() for char in story1 if char.isalpha()]
    alphabet1 = list("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
    plot_letter_frequency(
        letters_only1,
        alphabet1,
        "Frequency of All 26 Letters in 'Alder & Sons' Story (%)",
        "blue",
    )

    longest1 = find_longest_word(story1)
    longest2 = find_longest_word(story2)
    print(f"Longest word for English text: '{longest1}' ({len(longest1)} characters)")
    print(f"Longest word for Turkish text: '{longest2}' ({len(longest2)} characters)")
else:
    print("Invalid entry! Enter 'e' for the English chart, 't' for the Turkish chart, or 'b' for both.")
```


