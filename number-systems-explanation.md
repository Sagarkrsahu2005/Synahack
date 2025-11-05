# Number Systems Explained

## Overview

Number systems are mathematical notations for representing numbers using a consistent set of symbols and rules. The four most common number systems in computing and mathematics are Decimal, Binary, Octal, and Hexadecimal.

---

## 1. Decimal Number System

### Base
**Base 10** (also called Denary)

### Symbols
Uses 10 digits: **0, 1, 2, 3, 4, 5, 6, 7, 8, 9**

### Positional Value System
Each position represents a power of 10, starting from the rightmost digit (position 0).

```
Position:     4    3    2    1    0
Power of 10: 10⁴  10³  10²  10¹  10⁰
Value:       10000 1000 100  10   1
```

### Example 1: Number 2547
```
2547₁₀ = (2 × 10³) + (5 × 10²) + (4 × 10¹) + (7 × 10⁰)
       = (2 × 1000) + (5 × 100) + (4 × 10) + (7 × 1)
       = 2000 + 500 + 40 + 7
       = 2547
```

### Example 2: Number 305.42
```
305.42₁₀ = (3 × 10²) + (0 × 10¹) + (5 × 10⁰) + (4 × 10⁻¹) + (2 × 10⁻²)
         = (3 × 100) + (0 × 10) + (5 × 1) + (4 × 0.1) + (2 × 0.01)
         = 300 + 0 + 5 + 0.4 + 0.02
         = 305.42
```

---

## 2. Binary Number System

### Base
**Base 2**

### Symbols
Uses 2 digits: **0, 1** (called bits - binary digits)

### Positional Value System
Each position represents a power of 2, starting from the rightmost digit (position 0).

```
Position:    7    6    5    4    3    2    1    0
Power of 2:  2⁷   2⁶   2⁵   2⁴   2³   2²   2¹   2⁰
Value:       128  64   32   16   8    4    2    1
```

### Example 1: Binary 1011
```
1011₂ = (1 × 2³) + (0 × 2²) + (1 × 2¹) + (1 × 2⁰)
      = (1 × 8) + (0 × 4) + (1 × 2) + (1 × 1)
      = 8 + 0 + 2 + 1
      = 11₁₀
```

### Example 2: Binary 11010110
```
11010110₂ = (1 × 2⁷) + (1 × 2⁶) + (0 × 2⁵) + (1 × 2⁴) + (0 × 2³) + (1 × 2²) + (1 × 2¹) + (0 × 2⁰)
          = 128 + 64 + 0 + 16 + 0 + 4 + 2 + 0
          = 214₁₀
```

### Example 3: Convert Decimal 45 to Binary
```
45 ÷ 2 = 22 remainder 1  (LSB - Least Significant Bit)
22 ÷ 2 = 11 remainder 0
11 ÷ 2 = 5  remainder 1
5  ÷ 2 = 2  remainder 1
2  ÷ 2 = 1  remainder 0
1  ÷ 2 = 0  remainder 1  (MSB - Most Significant Bit)

Reading from bottom to top: 45₁₀ = 101101₂
```

---

## 3. Octal Number System

### Base
**Base 8**

### Symbols
Uses 8 digits: **0, 1, 2, 3, 4, 5, 6, 7**

### Positional Value System
Each position represents a power of 8, starting from the rightmost digit (position 0).

```
Position:    4    3    2    1    0
Power of 8:  8⁴   8³   8²   8¹   8⁰
Value:       4096 512  64   8    1
```

### Example 1: Octal 347
```
347₈ = (3 × 8²) + (4 × 8¹) + (7 × 8⁰)
     = (3 × 64) + (4 × 8) + (7 × 1)
     = 192 + 32 + 7
     = 231₁₀
```

### Example 2: Octal 1275
```
1275₈ = (1 × 8³) + (2 × 8²) + (7 × 8¹) + (5 × 8⁰)
      = (1 × 512) + (2 × 64) + (7 × 8) + (5 × 1)
      = 512 + 128 + 56 + 5
      = 701₁₀
```

### Example 3: Convert Decimal 156 to Octal
```
156 ÷ 8 = 19 remainder 4
19  ÷ 8 = 2  remainder 3
2   ÷ 8 = 0  remainder 2

Reading from bottom to top: 156₁₀ = 234₈
```

### Relationship with Binary
Octal is convenient because each octal digit represents exactly 3 binary digits.

```
Binary: 101 110 011
Octal:   5   6   3

So 101110011₂ = 563₈
```

---

## 4. Hexadecimal Number System

### Base
**Base 16** (also called Hex)

### Symbols
Uses 16 symbols: **0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F**

Where:
- A = 10
- B = 11
- C = 12
- D = 13
- E = 14
- F = 15

### Positional Value System
Each position represents a power of 16, starting from the rightmost digit (position 0).

```
Position:     3     2     1     0
Power of 16: 16³   16²   16¹   16⁰
Value:       4096  256   16    1
```

### Example 1: Hexadecimal 2AF
```
2AF₁₆ = (2 × 16²) + (A × 16¹) + (F × 16⁰)
      = (2 × 256) + (10 × 16) + (15 × 1)
      = 512 + 160 + 15
      = 687₁₀
```

### Example 2: Hexadecimal 1B4C
```
1B4C₁₆ = (1 × 16³) + (B × 16²) + (4 × 16¹) + (C × 16⁰)
       = (1 × 4096) + (11 × 256) + (4 × 16) + (12 × 1)
       = 4096 + 2816 + 64 + 12
       = 6988₁₀
```

### Example 3: Convert Decimal 250 to Hexadecimal
```
250 ÷ 16 = 15 remainder 10 (A in hex)
15  ÷ 16 = 0  remainder 15 (F in hex)

Reading from bottom to top: 250₁₀ = FA₁₆
```

### Relationship with Binary
Hexadecimal is widely used in computing because each hex digit represents exactly 4 binary digits (a nibble).

```
Binary: 1101 0110 1011 1110
Hex:     D    6    B    E

So 1101011010111110₂ = D6BE₁₆
```

---

## Quick Conversion Table

| Decimal | Binary | Octal | Hexadecimal |
|---------|--------|-------|-------------|
| 0       | 0000   | 0     | 0           |
| 1       | 0001   | 1     | 1           |
| 2       | 0010   | 2     | 2           |
| 3       | 0011   | 3     | 3           |
| 4       | 0100   | 4     | 4           |
| 5       | 0101   | 5     | 5           |
| 6       | 0110   | 6     | 6           |
| 7       | 0111   | 7     | 7           |
| 8       | 1000   | 10    | 8           |
| 9       | 1001   | 11    | 9           |
| 10      | 1010   | 12    | A           |
| 11      | 1011   | 13    | B           |
| 12      | 1100   | 14    | C           |
| 13      | 1101   | 15    | D           |
| 14      | 1110   | 16    | E           |
| 15      | 1111   | 17    | F           |
| 16      | 10000  | 20    | 10          |

---

## Practical Applications

### Binary
- Computer processors and digital circuits
- Data storage and transmission
- Boolean logic and bit operations

### Octal
- File permissions in Unix/Linux systems (e.g., chmod 755)
- Legacy computing systems
- Compact representation of binary data

### Hexadecimal
- Memory addresses in programming
- Color codes in web design (e.g., #FF5733)
- Assembly language and machine code
- MAC addresses and IPv6 addresses
- Debugging and low-level programming

### Decimal
- Everyday arithmetic and calculations
- Financial transactions
- Human-readable number representation

---

## Summary

| Number System | Base | Number of Symbols | Symbols Used                    | Bits per Digit |
|---------------|------|-------------------|---------------------------------|----------------|
| Decimal       | 10   | 10                | 0-9                             | ~3.32          |
| Binary        | 2    | 2                 | 0, 1                            | 1              |
| Octal         | 8    | 8                 | 0-7                             | 3              |
| Hexadecimal   | 16   | 16                | 0-9, A-F                        | 4              |

Each number system has its unique advantages:
- **Decimal** is intuitive for humans
- **Binary** is fundamental for digital electronics
- **Octal** provides a more compact representation than binary (3:1 ratio)
- **Hexadecimal** offers the most compact representation (4:1 ratio) and is widely used in computing
