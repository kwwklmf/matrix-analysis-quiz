# Lecture 5–7 Quiz 复习 · 定义、结论与证明

三讲共 **37 个页边标注条目**。下面的编号可以直接点击。复习证明时，先只看标题和结论，在纸上写出推导，再对照正文检查每一步。

| 讲次 | DEF · 默写定义 | 只标 RESULT · 写全条件与结论 | RESULT + PROOF · 同时掌握证明 |
|---|---|---|---|
| [Lecture 5 · 奇异值分解](#lecture-5) | [5.1](#d5-1) | [5.8](#r5-8)、[5.9](#r5-9)、[5.10](#r5-10)、[5.12](#r5-12)、[5.13](#r5-13) | [5.1](#r5-1)、[5.2](#r5-2)、[5.4](#r5-4)、[5.6](#r5-6)、[5.7](#r5-7) |
| [Lecture 6 · LU 分解](#lecture-6) | [6.1](#d6-1) | [6.6](#r6-6)、[6.7](#r6-7) | [6.1](#r6-1)、[6.2](#r6-2)、[6.3](#r6-3)、[6.10](#r6-10) |
| [Lecture 7 · Jordan 形与矩阵指数](#lecture-7) | [7.1](#d7-1)、[7.2](#d7-2)、[7.3](#d7-3)、[7.4](#d7-4) | [7.7](#r7-7)、[7.16](#r7-16)、[7.18](#r7-18) | [7.1](#r7-1)、[7.2](#r7-2)、[7.3](#r7-3)、[7.6](#r7-6)、[7.9](#r7-9)、[7.17](#r7-17)、[7.20](#r7-20)、[7.21](#r7-21)、[7.23](#r7-23)、[7.24](#r7-24)、[7.25](#r7-25)、[7.27](#r7-27) |
| **合计** | **6 条** | **10 条** | **21 条** |

讲义给 Definition 单独编号。例如 Definition 5.1 是伪逆，Theorem 5.1 是奇异值分解。每条标题下都列出讲义印刷页码和 PDF 页码。文末有[三道闭卷自测](#闭卷自测)。

## Lecture 5

本讲把 $A$ 看成从 $\mathbb C^m$ 到 $\mathbb C^n$ 的线性映射，因此 $A$ 是 **$n$ 行、$m$ 列**。记 $q=\min(n,m)$，$r=\operatorname{rank}(A)$，$A^*$ 为共轭转置。奇异值 $\sigma_1\ge\cdots\ge\sigma_q\ge0$ 按降序排列，Hermitian 矩阵的特征值按升序排列。$\|A\|$ 表示欧氏范数诱导的算子范数，$\|A\|_{\mathrm{HS}}$ 表示 Hilbert–Schmidt（Frobenius）范数。

<a id="r5-1"></a>

### Theorem 5.1 · 奇异值分解（SVD）

**RESULT + PROOF** · 讲义 55–56 页 / PDF 1–2

任意 $A\in\mathbb C^{n\times m}$ 都有分解

$$
A=V\Sigma W^*,\qquad V=(v_1,\ldots,v_n),\qquad W=(w_1,\ldots,w_m).
$$

$V,W$ 分别是 $n\times n$ 和 $m\times m$ 酉矩阵。$\Sigma\in\mathbb R^{n\times m}$ 仅在 $(j,j)$ 处填 $\sigma_j$（$1\le j\le q$），其余元素为零。恰有 $r$ 个奇异值为正。$v_j,w_j$ 分别称为左、右奇异向量。若 $A$ 为实矩阵，可取 $V,W$ 为实正交矩阵。

**证明**

1. **先找右奇异向量。** $A^*A$ 是 Hermitian 半正定矩阵，且 $x^*A^*Ax=\|Ax\|_2^2$ 给出 $\ker(A^*A)=\ker A$。由谱定理取标准正交特征基 $w_1,\ldots,w_m$，使 $A^*Aw_j=\mu_jw_j$，$\mu_1\ge\cdots\ge\mu_m\ge0$。由秩–零度定理，恰有 $r$ 个 $\mu_j>0$。
2. **用 $A$ 构造左奇异向量。** 对 $1\le j\le q$ 令 $\sigma_j=\sqrt{\mu_j}$。对 $j\le r$ 令 $v_j=Aw_j/\sigma_j$。它们标准正交，因为对 $i,j\le r$，

   $$
   v_i^*v_j=\frac{w_i^*A^*Aw_j}{\sigma_i\sigma_j}
   =\frac{\mu_j}{\sigma_i\sigma_j}w_i^*w_j=\delta_{ij}.
   $$

3. **补齐基，再按列验算。** 把 $v_1,\ldots,v_r$ 补成 $\mathbb C^n$ 的标准正交基。对 $j\le r$ 有 $Aw_j=\sigma_jv_j$。对 $r<j\le m$ 有 $\|Aw_j\|_2^2=\mu_j=0$。所以 $AW=V\Sigma$，右乘 $W^*$ 即得分解。实矩阵可在上述两处分别使用实谱定理和实正交基扩充。

<a id="r5-2"></a>

### Lemma 5.2 · 两个 Gram 矩阵的谱

**RESULT + PROOF** · 讲义 56 页 / PDF 2

$AA^*$ 与 $A^*A$ 的正特征值连同重数都是 $\sigma_1^2,\ldots,\sigma_r^2$。零特征值的重数分别为 $n-r$ 和 $m-r$。按讲义的排序，式 (5.2) 为

$$
\sigma_j(A)=\sqrt{\lambda_{m-j+1}(A^*A)}
=\sqrt{\lambda_{n-j+1}(AA^*)},\qquad 1\le j\le q.
$$

若 $n\le m$，则 $\chi_{A^*A}(t)=t^{m-n}\chi_{AA^*}(t)$，其中 $\chi_B(t)=\det(tI-B)$。

**证明**

代入 SVD 得 $AA^*=V(\Sigma\Sigma^*)V^*$ 和 $A^*A=W(\Sigma^*\Sigma)W^*$。中间两个对角矩阵分别有 $n$ 和 $m$ 个对角元，前 $r$ 项均为 $\sigma_j^2$，其余为零。这给出正谱、零重数及倒序开根的公式。再把对角元代入特征多项式，

$$
\chi_{AA^*}(t)=t^{n-r}\prod_{j=1}^r(t-\sigma_j^2),\qquad
\chi_{A^*A}(t)=t^{m-r}\prod_{j=1}^r(t-\sigma_j^2).
$$

两式相比较即得 $n\le m$ 时的关系。

<a id="r5-4"></a>

### Proposition 5.4 · 正规矩阵的奇异值

**RESULT + PROOF** · 讲义 56 页 / PDF 2

设 $A\in\mathbb C^{n\times n}$ 正规，即 $A^*A=AA^*$。把特征值按代数重数列出，并按模从大到小重新编号，则 $\sigma_j(A)=|\lambda_j|$，$1\le j\le n$。

**证明**

1. 用 Schur 分解写 $T=U^*AU$，其中 $U$ 酉、$T$ 上三角。$T$ 仍正规。比较 $T^*T$ 和 $TT^*$ 的 $(1,1)$ 元得 $|T_{11}|^2=\sum_{j=1}^n|T_{1j}|^2$。所以第一行主对角线右侧全为零。
2. 此时 $T$ 分成一个标量块和一个仍然正规的上三角块。对后者归纳，得到 $T=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$。
3. 因而 $A^*A=U\operatorname{diag}(|\lambda_1|^2,\ldots,|\lambda_n|^2)U^*$。用 Lemma 5.2 开平方，再按模降序排列。

<a id="r5-6"></a>

### Lemma 5.6 · 从 SVD 读出像与核

**RESULT + PROOF** · 讲义 57 页 / PDF 3

设 $A=V\Sigma W^*$，$\operatorname{rank}(A)=r$。四个空间为

$$
\begin{aligned}
\operatorname{Im}(A)&=\operatorname{span}(v_1,\ldots,v_r),\\
\ker A&=\operatorname{span}(w_{r+1},\ldots,w_m),\\
\operatorname{Im}(A^*)&=\operatorname{span}(w_1,\ldots,w_r)=(\ker A)^\perp,\\
\ker A^*&=\operatorname{span}(v_{r+1},\ldots,v_n)=\operatorname{Im}(A)^\perp .
\end{aligned}
$$

**证明**

写 $x=\sum_{j=1}^m\xi_jw_j$，则 $Ax=\sum_{j=1}^r\sigma_j\xi_jv_j$。前 $r$ 个输出系数可任意指定，所以得到 $\operatorname{Im}(A)$。输出等于零当且仅当前 $r$ 个输入系数全为零，所以得到 $\ker A$。对 $A^*=W\Sigma^*V^*$ 交换两组基做同一计算，得到另两个空间。两组基各自标准正交，便得到两个正交补等式。空向量组的张成空间取 $\{0\}$。

<a id="r5-7"></a>

### Lemma 5.7 · 两种范数与奇异值

**RESULT + PROOF** · 讲义 57 页 / PDF 3

对任意酉矩阵 $U\in\mathbb C^{n\times n}$、$Z\in\mathbb C^{m\times m}$，有 $\|UAZ\|=\|A\|$、$\|UAZ\|_{\mathrm{HS}}=\|A\|_{\mathrm{HS}}$，并且

$$
\|A\|=\sigma_1(A),\qquad
\|A\|_{\mathrm{HS}}^2=\sum_{j=1}^{q}\sigma_j(A)^2. \tag{5.3}
$$

**证明**

1. $U$ 保持向量长度，$Z$ 把单位球面映满自身，故 $\max_{\|x\|_2=1}\|UAZx\|_2=\max_{\|y\|_2=1}\|Ay\|_2$。
2. HS 范数的平方等于各列长度的平方和，左乘 $U$ 保持它。又因 $\|B^*\|_{\mathrm{HS}}=\|B\|_{\mathrm{HS}}$，右乘也保持它，即 $\|AZ\|_{\mathrm{HS}}=\|Z^*A^*\|_{\mathrm{HS}}=\|A^*\|_{\mathrm{HS}}$。
3. 因此只需计算 $\Sigma$。对任意 $y$，$\|\Sigma y\|_2^2=\sum_{j=1}^q\sigma_j^2|y_j|^2\le\sigma_1^2\|y\|_2^2$，而 $y=e_1$ 取等。把 $\Sigma$ 各元素的模平方相加，就得到另一条公式。

<a id="r5-8"></a>

### Theorem 5.8 · 奇异值的 Courant–Fischer 公式

**RESULT** · 讲义 57 页 / PDF 3

对 $1\le k\le q$，在**输入空间** $\mathbb C^m$ 的子空间中取极值，

$$
\begin{aligned}
\sigma_k(A)
&=\min_{\substack{S\subseteq\mathbb C^m\\\dim S=m-k+1}}
       \ \max_{0\ne x\in S}\frac{\|Ax\|_2}{\|x\|_2},\\
\sigma_k(A)
&=\max_{\substack{S\subseteq\mathbb C^m\\\dim S=k}}
       \ \min_{0\ne x\in S}\frac{\|Ax\|_2}{\|x\|_2}.
\end{aligned}
$$

记维数可以检查 $k=1$。第一式在整个 $\mathbb C^m$ 上求最大伸长量，第二式选出伸长量最大的一条直线。

<a id="r5-9"></a>

### Lemma 5.9 · 低秩扰动下的奇异值

**RESULT** · 讲义 58 页 / PDF 4

设 $M,E\in\mathbb C^{n\times m}$，整数 $0\le k<q$，且 $\operatorname{rank}(E)\le k$。则对每个 $1\le j\le q-k$，

$$
\sigma_{j+k}(M)\le\sigma_j(M+E),\qquad
\sigma_{j+k}(M+E)\le\sigma_j(M).
$$

两式可以互相检查。把第一式中的 $M,E$ 换成 $M+E,-E$ 就得到第二式。

<a id="r5-10"></a>

### Theorem 5.10 · 截断 SVD 给出最佳低秩逼近

**RESULT** · 讲义 58 页 / PDF 4

取整数 $0\le k\le r$。保留前 $k$ 个奇异值，得 $A_k=\sum_{j=1}^k\sigma_jv_jw_j^*$，其中 $A_0=0$。Eckart–Young–Mirsky 定理指出，在所有同型且秩至多为 $k$ 的矩阵 $B$ 中，$A_k$ 同时使下列两种误差达到最小值。

$$
\begin{aligned}
\min_{\operatorname{rank}(B)\le k}\|A-B\|
 &=\|A-A_k\|=\sigma_{k+1}(A),\\
\min_{\operatorname{rank}(B)\le k}\|A-B\|_{\mathrm{HS}}
 &=\|A-A_k\|_{\mathrm{HS}}=\sqrt{\sum_{j=k+1}^{r}\sigma_j(A)^2}.
\end{aligned}
$$

算子范数取丢掉的最大奇异值，HS 范数取整个尾部的平方和再开根。约定 $\sigma_{q+1}=0$。当 $k=r$ 时 $A_r=A$，两种误差都为零。

<a id="d5-1"></a>

### Definition 5.1 · Moore–Penrose 伪逆

**DEF** · 讲义 59 页 / PDF 5

给定 $A=V\Sigma W^*$，把 $\Sigma$ 的形状从 $n\times m$ 变为 $m\times n$，将前 $r$ 个正奇异值取倒数，其余位置填零，得到 $\Sigma^\dagger$。定义

$$
A^\dagger=W\Sigma^\dagger V^*
=\sum_{j=1}^r\frac{1}{\sigma_j}\,w_jv_j^*
\in\mathbb C^{m\times n}. \tag{5.6}
$$

$A=0$ 时 $A^\dagger=0$。**英文表述**　Given an SVD $A=V\Sigma W^*$, its Moore–Penrose pseudoinverse is $A^\dagger=W\Sigma^\dagger V^*$, where $\Sigma^\dagger$ has the transposed shape and reciprocals of the positive singular values on its diagonal, with zeros elsewhere.

<a id="r5-12"></a>

### Corollary 5.12 · 满列秩与满行秩的伪逆

**RESULT** · 讲义 59 页 / PDF 5

| 条件 | 可逆的矩阵 | 伪逆 | 得到的单位矩阵 |
|---|---|---|---|
| 满列秩，$r=m$ | $A^*A$ | $A^\dagger=(A^*A)^{-1}A^*$ | $A^\dagger A=I_m$ |
| 满行秩，$r=n$ | $AA^*$ | $A^\dagger=A^*(AA^*)^{-1}$ | $AA^\dagger=I_n$ |

<a id="r5-13"></a>

### Theorem 5.13 · 最小二乘解与最小范数解

**RESULT** · 讲义 60 页 / PDF 6

设 $b\in\mathbb C^n$，$A\in\mathbb C^{n\times m}$ 的秩为 $r$。答题时分别给出以下三个量。

1. **最小残差的平方。** $AA^\dagger b$ 是 $b$ 在 $\operatorname{Im}(A)$ 上的正交投影，故

   $$
   \min_{x\in\mathbb C^m}\|b-Ax\|_2^2
   =\|b-AA^\dagger b\|_2^2=\sum_{j=r+1}^{n}|v_j^*b|^2.
   $$

2. **全部最小二乘解。** 解集为 $A^\dagger b+\ker A=\{A^\dagger b+z\mid z\in\ker A\}$。加上任何核向量都给出同一个 $Ax$。
3. **其中唯一范数最小的解。** $x_{\min}=A^\dagger b$，且 $\displaystyle \|A^\dagger b\|_2^2=\sum_{j=1}^{r}\left|\frac{v_j^*b}{\sigma_j}\right|^2$。因为 $A^\dagger b$ 与 $\ker A$ 正交，加上非零 $z\in\ker A$ 会增大解的范数。

## Lecture 6

本讲设 $\mathbb K=\mathbb R$ 或 $\mathbb C$，$A\in\mathbb K^{n\times n}$。$A_{[k]}$ 是左上角 $k\times k$ 的**顺序主子矩阵**，$\Delta_k=\det A_{[k]}$，约定 $\Delta_0=1$。称三角矩阵为**单位三角矩阵**，指它的主对角元都等于 $1$。

<a id="r6-1"></a>

### Lemma 6.1 · 逆矩阵可写成原矩阵的多项式

**RESULT + PROOF** · 讲义 62–63 页 / PDF 1–2

若 $T\in\mathbb K^{n\times n}$ 可逆，则存在 $p\in\mathbb K[X]$，使 $T^{-1}=p(T)$ 且 $\deg p\le n^2-1$。

**证明**

1. 矩阵空间维数为 $n^2$，所以 $I,T,\ldots,T^{n^2}$ 线性相关。取第一次出现相关的幂次 $d$，则 $1\le d\le n^2$，前 $d$ 项 $I,T,\ldots,T^{d-1}$ 线性无关，而 $T^d=a_0I+\sum_{j=1}^{d-1}a_jT^j$。
2. **为什么一定能除以 $a_0$？** 若 $a_0=0$，两边乘 $T^{-1}$ 得 $T^{d-1}=\sum_{j=1}^{d-1}a_jT^{j-1}$，与前 $d$ 项无关矛盾。
3. 在原关系两边乘 $T^{-1}$，移项得

   $$
   T^{-1}=\frac{1}{a_0}\left(T^{d-1}-\sum_{j=1}^{d-1}a_jT^{j-1}\right).
   $$

   右端正是 $T$ 的多项式，次数至多 $d-1\le n^2-1$。

<a id="r6-2"></a>

### Lemma 6.2 · 三角矩阵的逆

**RESULT + PROOF** · 讲义 63 页 / PDF 2

若 $T$ 是可逆上三角矩阵，则 $T^{-1}$ 也是上三角矩阵。下三角情形同理。两种情形均有 $(T^{-1})_{ii}=1/t_{ii}$，所以单位三角矩阵求逆后仍是相同类型的单位三角矩阵。

**证明**

$I$ 与 $T$ 都是上三角矩阵，上三角矩阵对加法、数乘、乘法封闭，所以 $T$ 的每个多项式都上三角。由 Lemma 6.1，$T^{-1}=p(T)$ 也上三角。两个同型三角矩阵相乘时，第 $i$ 个对角元等于两者第 $i$ 个对角元之积。对 $TT^{-1}=I$ 取该元素便得 $t_{ii}(T^{-1})_{ii}=1$。把上三角换成下三角，论证相同。

<a id="d6-1"></a>

### Definition 6.1 · LU 分解

**DEF** · 讲义 63 页 / PDF 2

$A=LU$ 称为 LU 分解，其中 $L$ 下三角，$U$ 上三角。讲义默认采用**规范化 LU**，即要求 $\ell_{ii}=1$。在可逆情形，解 $Ax=b$ 的顺序是先解 $Ly=b$，再解 $Ux=y$。

**英文表述**　An LU decomposition is a factorization $A=LU$ with $L$ lower triangular and $U$ upper triangular. Under the course convention, $L$ has ones on its diagonal.

<a id="r6-3"></a>

### Theorem 6.3 · 不换行的 LU 何时存在且唯一

**RESULT + PROOF** · 讲义 63–64 页 / PDF 2–3

设 $A$ **可逆**。$A$ 存在不换行的 LU 分解，当且仅当 $\Delta_k\ne0$ 对 $k=1,\ldots,n$ 全部成立。存在时，取 $L$ 为单位下三角所得到的分解唯一。

**证明**

1. **必要性。** 若 $A=LU$，两个因子都可逆。由三角结构 $A_{[k]}=L_{[k]}U_{[k]}$，所以 $\Delta_k=\prod_{j=1}^k u_{jj}\ne0$。
2. **充分性，用一次消元把问题降一阶。** $n=1$ 时取 $L=[1]$、$U=A$。对 $n>1$，写 $A=\begin{pmatrix}\alpha&r\\c&B\end{pmatrix}$，其中 $\alpha=\Delta_1\ne0$，$r$ 为行向量，$c$ 为列向量。消去首列后，右下块为 Schur 补 $S=B-cr/\alpha$。对 $A_{[k+1]}$ 做同样的消元，行列式不变，得到 $\Delta_{k+1}=\alpha\det S_{[k]}$。故 $S$ 的各个顺序主子式也非零。
3. **拼回因子。** 对 $S$ 用归纳假设，写成 $S=L_1U_1$。此时

   $$
   A=\begin{pmatrix}1&0\\c/\alpha&L_1\end{pmatrix}
     \begin{pmatrix}\alpha&r\\0&U_1\end{pmatrix},
   $$

   左因子是单位下三角，右因子是上三角。
4. **唯一性。** 设 $LU=\widetilde L\widetilde U$ 为两个规范化分解，则 $\widetilde L^{-1}L=\widetilde U U^{-1}$。左边是单位下三角，右边是上三角。共同的矩阵只能是 $I$，于是两组因子逐个相同。

<a id="r6-6"></a>

### Corollary 6.6 · LDU 分解与主元

**RESULT** · 讲义 66 页 / PDF 5

若 $\Delta_k\ne0$ 对 $k=1,\ldots,n$ 都成立，则有唯一分解 $A=LDR$。$L$ 是单位下三角矩阵，$R$ 是单位上三角矩阵，$D=\operatorname{diag}(d_1,\ldots,d_n)$ 可逆，且

$$
d_k=\frac{\Delta_k}{\Delta_{k-1}},\qquad k=1,\ldots,n.
$$

讲义用 $R$ 表示 LDU 的单位上三角因子。与 $A=LU$ 对照时，$U=DR$，所以 $D$ 的对角元就是原来的主元 $u_{kk}$。

<a id="r6-7"></a>

### Proposition 6.7 · Hermitian 矩阵的 $LDL^*$ 分解

**RESULT** · 讲义 66 页 / PDF 5

设 $A=A^*$ 且所有顺序主子矩阵都可逆。它的 LDU 分解满足

$$
A=LDL^*,\qquad D=\operatorname{diag}(d_1,\ldots,d_n),\qquad d_i\in\mathbb R\setminus\{0\}.
$$

其中 $L$ 单位下三角。进一步，$A\succ0\iff d_i>0$ 对所有 $i$ 成立。前一个结论给出主元为实且非零，正定性才要求它们全为正。

<a id="r6-10"></a>

### Theorem 6.10 · 允许换行的 LU 分解

**RESULT + PROOF** · 讲义 67 页 / PDF 6

每个可逆方阵 $A$ 都存在置换矩阵 $P$，使 $PA=LU$，其中 $L$ 单位下三角、$U$ 可逆上三角。讲义约定 $P$ 左乘 $A$，因此求解原方程 $Ax=b$ 时，应先解 $Ly=Pb$。

**证明**

1. 对阶数归纳。$n=1$ 时显然。$n>1$ 时，可逆矩阵第一列一定有非零元素。用行置换 $P_1$ 将它移到左上角，记作 $\alpha\ne0$。做一次消元，记首列乘数组成的向量为 $v$，得到

   $$
   P_1A=\begin{pmatrix}1&0\\v&I\end{pmatrix}
          \begin{pmatrix}\alpha&r\\0&S\end{pmatrix}.
   $$

2. $\det(P_1A)=\alpha\det S\ne0$，故 $S$ 可逆。对这个较小矩阵应用归纳假设，得到置换 $Q$ 以及 $QS=L_1U_1$。
3. 在大矩阵中保留首行、按 $Q$ 重排其余行。以前算出的首列乘数也随之变成 $Qv$。因此

   $$
   \underbrace{\operatorname{diag}(1,Q)P_1}_{P}A
   =\underbrace{\begin{pmatrix}1&0\\Qv&L_1\end{pmatrix}}_{L}
    \underbrace{\begin{pmatrix}\alpha&r\\0&U_1\end{pmatrix}}_{U}.
   $$

   $P$ 是置换矩阵，右侧两个因子具备所需的三角结构，且 $U$ 的对角元均非零。

## Lecture 7

记 $\mathbb K=\mathbb R$ 或 $\mathbb C$，$A\in\mathbb K^{n\times n}$，$\chi_A(X)=\det(XI_n-A)$。$P_A$ 是使 $P_A(A)=0$ 的最低次数首一多项式，称为最小多项式。代入多项式时常数 $1$ 对应 $I_n$。同一个矩阵的多项式彼此可交换，且 $(pq)(A)=p(A)q(A)$。

<a id="r7-1"></a>

### Proposition 7.1 · 多项式谱映射

**RESULT + PROOF** · 讲义 70 页 / PDF 1

对 $A\in\mathbb C^{n\times n}$、$p\in\mathbb C[X]$，有 $\operatorname{Sp}(p(A))=p(\operatorname{Sp}(A))$。更精确地，若按代数重数列出 $A$ 的特征值 $\lambda_1,\ldots,\lambda_n$，则 $p(A)$ 的特征值按重数恰为 $p(\lambda_1),\ldots,p(\lambda_n)$。不同 $\lambda$ 映到同一数值时，重数相加。实矩阵与实多项式也可在复数域中读谱。

**证明**

Schur 分解给出 $A=UTU^*$，其中 $T$ 上三角，对角元为 $\lambda_1,\ldots,\lambda_n$。$T^j$ 仍上三角，对角元为各 $\lambda_i^j$，故 $p(T)$ 的对角元逐个是 $p(\lambda_i)$。上三角矩阵的特征多项式由这些对角元给出，而 $p(A)=Up(T)U^*$ 与 $p(T)$ 相似，结论随之成立。

<a id="r7-2"></a>

### Theorem 7.2 · Cayley–Hamilton 定理

**RESULT + PROOF** · 讲义 71 页 / PDF 2

每个方阵都满足自己的特征多项式，即 $\chi_A(A)=0$。若 $\chi_A(X)=X^n+c_{n-1}X^{n-1}+\cdots+c_1X+c_0$，则

$$
A^n+c_{n-1}A^{n-1}+\cdots+c_1A+c_0I_n=0.
$$

**证明**

1. 在 $\mathbb C$ 上写 $A=UTU^*$，$T$ 上三角且对角元为 $\lambda_1,\ldots,\lambda_n$。令 $F_0=\{0\}$，$F_k=\operatorname{span}(e_1,\ldots,e_k)$。
2. **每个因子让子空间下降一层。** 对 $j<k$，上三角性给出 $(T-\lambda_kI)e_j\in F_j\subseteq F_{k-1}$。对 $j=k$，减去 $\lambda_ke_k$ 恰好消掉第 $k$ 个坐标，也落在 $F_{k-1}$。所以 $(T-\lambda_kI)F_k\subseteq F_{k-1}$。
3. 从右端的 $T-\lambda_nI$ 开始逐个作用，$(T-\lambda_1I)\cdots(T-\lambda_nI)$ 把 $F_n$ 送到 $F_0$。因 $\chi_A(X)=\prod_{k=1}^n(X-\lambda_k)$，这说明 $\chi_A(T)=0$。相似变换给出 $\chi_A(A)=0$。实矩阵视为复矩阵即可，所得矩阵等式仍在实数域成立。

<a id="r7-3"></a>

### Corollary 7.3 · 最小多项式、唯一余式与降幂

**RESULT + PROOF** · 讲义 71 页 / PDF 2

记 $d=\deg P_A$。有 $P_A\mid\chi_A$，$1\le d\le n$，且两者在 $\mathbb C$ 上有相同的根集。每个 $p(A)$ 都唯一地写成 $r(A)$，其中 $r=0$ 或 $\deg r<d$。因此

$$
\mathbb K[A]=\{p(A)\mid p\in\mathbb K[X]\},\qquad
\text{一组基为 }I,A,\ldots,A^{d-1},\qquad \dim\mathbb K[A]=d.
$$

**证明**

1. **整除与次数。** 把任何多项式 $f$ 带余除以 $P_A$。若 $f(A)=0$，余式也消去 $A$，由 $P_A$ 的最小次数知余式只能为零。因此 $f(A)=0\iff P_A\mid f$。取 $f=\chi_A$，由 7.2 得 $P_A\mid\chi_A$ 和 $d\le n$。非零常数多项式不可能消去 $A$，故 $d\ge1$。
2. **根集的两个方向。** 整除说明 $P_A$ 的根都是 $\chi_A$ 的根。反过来，若 $Ax=\lambda x$ 且 $x\ne0$，则 $0=P_A(A)x=P_A(\lambda)x$，故 $P_A(\lambda)=0$。实矩阵也可在 $\mathbb C^n$ 中取这个特征向量。
3. **余式的存在与唯一。** 写 $p=qP_A+r$，代入即得 $p(A)=r(A)$。若还有 $r_1(A)=r_2(A)$ 且两者次数均小于 $d$（允许零多项式），则 $r_1-r_2$ 消去 $A$，由最小性得 $r_1=r_2$。
4. **基与维数。** 展开 $r(A)$ 说明 $I,A,\ldots,A^{d-1}$ 张成 $\mathbb K[A]$。这些矩阵的任何非平凡线性关系都会给出一个次数小于 $d$ 的非零消去多项式，故它们也线性无关，维数即为 $d$。

<a id="r7-6"></a>

### Lemma 7.6 · 两个互素因子的核分解

**RESULT + PROOF** · 讲义 72 页 / PDF 3

若 $p,q\in\mathbb K[X]$ 互素，则 $\ker(p(A)q(A))=\ker p(A)\oplus\ker q(A)$，且两个直和分量都在 $A$ 的作用下不变。

**证明**

1. 由 Bézout 恒等式，存在 $u,v$ 使 $up+vq=1$。对 $x\in\ker(p(A)q(A))$，在 $A$ 处代入恒等式并作用于 $x$，得到

   $$
   x=\underbrace{v(A)q(A)x}_{x_p\in\ker p(A)}
    +\underbrace{u(A)p(A)x}_{x_q\in\ker q(A)}.
   $$

   例如 $p(A)x_p=v(A)p(A)q(A)x=0$，另一项的验证相同。反向包含也成立，因为 $p(A)q(A)$ 在两个核上都为零。
2. 若 $x$ 同时属于两个核，再用一次 Bézout 恒等式，立即得到 $x=0$。所以是直和。
3. 若 $x\in\ker p(A)$，则 $p(A)Ax=Ap(A)x=0$，故 $Ax$ 仍在该核中。对 $q$ 同理。

<a id="r7-7"></a>

### Theorem 7.7 · 多个互素因子的直和与投影

**RESULT** · 讲义 72–73 页 / PDF 3–4

若 $q_1,\ldots,q_s\in\mathbb K[X]$ 是**两两互素的非常数多项式**，且 $(q_1\cdots q_s)(A)=0$，则整个空间分解为

$$
\mathbb K^n=\bigoplus_{i=1}^s\ker q_i(A).
$$

沿其余分量投到 $\ker q_i(A)$ 的投影是 $A$ 的多项式。具体地，令 $R_i=\prod_{j\ne i}q_j$，选 $u_i,v_i$ 使 $u_iR_i+v_iq_i=1$，则 $\Pi_i=u_i(A)R_i(A)$。它在第 $i$ 个分量上为恒等，其余分量上为零。因此 $\sum_i\Pi_i=I$、$\Pi_i^2=\Pi_i$，且 $i\ne j$ 时 $\Pi_i\Pi_j=0$。

<a id="d7-1"></a>

### Definition 7.1 · 广义特征空间

**DEF** · 讲义 73 页 / PDF 4

对 $n\times n$ 矩阵 $A$ 的特征值 $\lambda$，广义特征空间和普通特征空间分别为

$$
G_\lambda=\ker\big((A-\lambda I_n)^n\big),\qquad
E_\lambda=\ker(A-\lambda I_n).
$$

$G_\lambda$ 中的非零向量称为广义特征向量。$E_\lambda\subseteq G_\lambda$。普通特征向量经 $A-\lambda I_n$ 作用一次就变为零，广义特征向量允许多作用几次。

**英文表述**　The generalized eigenspace for $\lambda$ is the kernel of $(A-\lambda I_n)^n$. Its nonzero elements are generalized eigenvectors.

<a id="r7-9"></a>

### Corollary 7.9 · 可对角化的最小多项式判据

**RESULT + PROOF** · 讲义 73 页 / PDF 4

$A$ 在 $\mathbb K$ 上可对角化，当且仅当 $P_A$ **在同一数域 $\mathbb K$ 上分裂为互不相同的一次因子**。

**证明**

1. 若 $P_A(X)=\prod_i(X-\lambda_i)$，其中 $\lambda_i\in\mathbb K$ 且彼此不同，则这些因子互素，乘积消去 $A$。由 7.7，$\mathbb K^n=\bigoplus_i\ker(A-\lambda_iI)$。把各个特征空间的基合并，就得到由特征向量组成的基。
2. 若 $A$ 在 $\mathbb K$ 上相似于对角矩阵 $D$，令 $g(X)=\prod_\lambda(X-\lambda)$，乘积遍历 $D$ 上不同的对角元，则 $g(D)=0$，所以 $g(A)=0$，$P_A\mid g$。又由 7.3，每个特征值都是 $P_A$ 的根，于是 $P_A=g$。

<a id="d7-2"></a>

### Definition 7.2 · 幂零链

**DEF** · 讲义 74 页 / PDF 5

$N$ 的一条长度为 $d$ 的链是有序向量组 $(v_1,\ldots,v_d)$，满足

$$
v_1\ne0,\qquad Nv_1=0,\qquad Nv_j=v_{j-1}\quad(2\le j\le d).
$$

从链尾 $x=v_d$ 出发，等价条件是 $N^dx=0$、$N^{d-1}x\ne0$，而 $v_j=N^{d-j}x$。例如长度为 $3$ 的链按 $v_3\mapsto v_2\mapsto v_1\mapsto0$ 的方向作用。

**英文表述**　A chain of length $d$ for $N$ is an ordered family $(v_1,\ldots,v_d)$ with $v_1\ne0$, $Nv_1=0$, and $Nv_j=v_{j-1}$ for $2\le j\le d$.

<a id="d7-3"></a>

### Definition 7.3 · Jordan 块与 Jordan 标准形

**DEF** · 讲义 75 页 / PDF 6

设 $d\ge1$，$\lambda\in\mathbb K$。大小为 $d$ 的 Jordan 块是 $J_d(\lambda)=\lambda I_d+J_d(0)$。主对角线全为 $\lambda$，**第一条超对角线**（主对角线上方紧邻的一条）全为 $1$，其余位置为零。例如

$$
J_1(\lambda)=[\lambda],\qquad
J_3(\lambda)=\begin{pmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{pmatrix}.
$$

Jordan 标准形是由若干 Jordan 块构成的分块对角矩阵。

**英文表述**　A Jordan block of size $d$ has $\lambda$ on the diagonal, ones on the first superdiagonal, and zeros elsewhere. A Jordan canonical form is a block diagonal matrix of Jordan blocks.

<a id="r7-16"></a>

### Theorem 7.16 · Jordan 标准形的存在性

**RESULT** · 讲义 75–76 页 / PDF 6–7

若 $\chi_A$ 在 $\mathbb K$ 上完全分裂，则存在可逆矩阵 $S\in\mathbb K^{n\times n}$，使

$$
S^{-1}AS=J=\bigoplus_{i=1}^{s}\ \bigoplus_{j=1}^{\alpha_i}J_{d_{ij}}(\lambda_i).
$$

$\lambda_1,\ldots,\lambda_s$ 是不同的特征值，$d_{ij}$ 是对应的块大小，$\alpha_i$ 是 $\lambda_i$ 的块数。特别地，每个复方阵都有 Jordan 标准形。对实矩阵，要在实数域写出这样的形，需检查特征多项式在实数域分裂。

<a id="r7-17"></a>

### Proposition 7.17 · 从 Jordan 块读重数与最小多项式

**RESULT + PROOF** · 讲义 76 页 / PDF 7

固定特征值 $\lambda_i$，设对应各块大小为 $d_{i1},\ldots,d_{i\alpha_i}$。三项分别看**总长度、块数、最大长度**。

| 所求的量 | 从 $\lambda_i$ 的块读出 |
|---|---|
| 代数重数 $\beta_i$ | $\beta_i=\sum_{j=1}^{\alpha_i}d_{ij}=\dim G_{\lambda_i}$ |
| 几何重数 $\dim E_{\lambda_i}$ | $\alpha_i$，即块数 |
| $P_A$ 中因子 $X-\lambda_i$ 的指数 | $\max_j d_{ij}$，所以 $P_A(X)=\prod_i(X-\lambda_i)^{\max_j d_{ij}}$ |

**证明**

1. 一个大小为 $d$ 的 $\lambda_i$ 块贡献 $d$ 个等于 $\lambda_i$ 的对角元，故其特征多项式贡献 $(X-\lambda_i)^d$。在该块上 $(J-\lambda_iI)^n=0$，而其他特征值的块平移后可逆。因此这些块的总长度既是代数重数，也是 $\dim G_{\lambda_i}$。
2. 每个 $\lambda_i$ 块平移后变成 $J_d(0)$。在标准基下，$J_d(0)e_1=0$，而 $J_d(0)e_j=e_{j-1}$ 对 $2\le j\le d$ 成立，故核恰由 $e_1$ 张成。其他特征值的块贡献零维核，合计得到几何重数 $\alpha_i$。
3. 在一个 $\lambda_i$ 块上，$N=J_d(\lambda_i)-\lambda_iI$ 满足 $N^d=0$ 而 $N^{d-1}\ne0$。把非零多项式写成 $p(X)=(X-\lambda_i)^h g(X)$，$g(\lambda_i)\ne0$。则 $g(J_d(\lambda_i))$ 是对角元均为 $g(\lambda_i)$ 的可逆上三角矩阵。因此 $p$ 消去这个块当且仅当 $h\ge d$。要同时消去所有块，每个特征值所需的最小指数就是其最大块长。

<a id="r7-18"></a>

### Theorem 7.18 · Jordan 标准形的唯一性

**RESULT** · 讲义 76 页 / PDF 7

Jordan 标准形在**对角块的排列顺序**意义下唯一。具体说，每个特征值对应哪些大小的块、每种大小有几个，都由 $A$ 决定。换基矩阵 $S$ 可有多种选择。

<a id="r7-20"></a>

### Proposition 7.20 · Jordan 块上的有限 Taylor 公式

**RESULT + PROOF** · 讲义 77 页 / PDF 8

令 $J=J_d(\lambda)=\lambda I_d+N$，$N=J_d(0)$。对任意多项式 $p$，

$$
p(J)=\sum_{k=0}^{d-1}\frac{p^{(k)}(\lambda)}{k!}N^k,\qquad
p(J)=0\iff (X-\lambda)^d\mid p(X).
$$

**证明**

1. 将 $p(X)$ 按 $X-\lambda$ 的幂作 Taylor 展开。代入 $X=J$ 时 $X-\lambda$ 对应 $N$，而 $N^d=0$，所以只剩 $k=0,\ldots,d-1$ 的项。
2. $I,N,\ldots,N^{d-1}$ 各自的非零元分别位于主对角线、第 $1$ 条直到第 $d-1$ 条超对角线，互不重叠，故这些矩阵线性无关。因此 $p(J)=0$ 当且仅当 $p(\lambda),p'(\lambda),\ldots,p^{(d-1)}(\lambda)$ 全为零，等价于 $(X-\lambda)^d\mid p$。例如 $d=2$ 时，

   $$
   p(J_2(\lambda))=\begin{pmatrix}p(\lambda)&p'(\lambda)\\0&p(\lambda)\end{pmatrix}.
   $$

<a id="d7-4"></a>

### Definition 7.4 · 矩阵指数

**DEF** · 讲义 77 页 / PDF 8

对任意方阵 $A$，矩阵指数是绝对收敛的矩阵幂级数

$$
e^A=\exp(A)=\sum_{k=0}^{\infty}\frac{A^k}{k!}
=I+A+\frac{A^2}{2!}+\cdots .
$$

由 $\|A^k\|\le\|A\|^k$，有 $\sum_{k\ge0}\|A^k/k!\|\le e^{\|A\|}$。**英文表述**　The matrix exponential of a square matrix $A$ is the sum of the absolutely convergent series $\sum_{k=0}^\infty A^k/k!$, with $A^0=I$.

<a id="r7-21"></a>

### Proposition 7.21 · 矩阵指数的恒等式

**RESULT + PROOF** · 讲义 77 页 / PDF 8

| 条件 | 结论 |
|---|---|
| $S$ 可逆 | $e^{S^{-1}AS}=S^{-1}e^AS$ |
| $A_1,\ldots,A_s$ 是方块 | $e^{\operatorname{diag}(A_1,\ldots,A_s)}=\operatorname{diag}(e^{A_1},\ldots,e^{A_s})$ |
| $A,B$ 同型，且 **$AB=BA$** | $e^{A+B}=e^Ae^B=e^Be^A$ |
| $t,u\in\mathbb R$ | $e^{(t+u)A}=e^{tA}e^{uA}$，$(e^{tA})^{-1}=e^{-tA}$ |
| $t\in\mathbb R$ | $\dfrac{d}{dt}e^{tA}=Ae^{tA}=e^{tA}A$ |

**证明**

1. **相似与分块。** $(S^{-1}AS)^k=S^{-1}A^kS$。分块对角矩阵的 $k$ 次幂也逐块取幂。对指数级数的每个部分和使用这两个事实，再取极限，得到前两式。
2. **交换时拆指数。** 绝对收敛允许把 $e^Ae^B$ 的乘积按总次数 $m$ 分组。$AB=BA$ 保证可以使用二项式公式，所以

   $$
   e^Ae^B=\sum_{m=0}^{\infty}\sum_{k=0}^m
       \frac{A^kB^{m-k}}{k!(m-k)!}
   =\sum_{m=0}^{\infty}\frac{(A+B)^m}{m!}=e^{A+B}.
   $$

   交换 $A,B$ 得另一个乘法顺序。取 $tA,uA$ 得群性质，再取 $u=-t$ 并用 $e^0=I$ 得逆公式。
3. **求导。** 在 $|t|\le T$ 上，第 $k$ 项求导后的范数至多为 $T^{k-1}\|A\|^k/(k-1)!$。这些上界之和为 $\|A\|e^{T\|A\|}$，故导数级数在每个有界区间上一致收敛，可以逐项求导。于是

   $$
   \frac{d}{dt}e^{tA}
   =\sum_{k=1}^{\infty}\frac{t^{k-1}A^k}{(k-1)!}=Ae^{tA}.
   $$

   $A$ 和自己的每个幂都可交换，故也等于 $e^{tA}A$。

<a id="r7-23"></a>

### Proposition 7.23 · Jordan 块的指数

**RESULT + PROOF** · 讲义 78 页 / PDF 9

设 $J=J_d(\lambda)$、$N=J_d(0)$。对 $t\in\mathbb R$，有

$$
e^{tJ}=e^{t\lambda}\sum_{k=0}^{d-1}\frac{t^k}{k!}N^k,\qquad
(e^{tJ})_{ij}=
\begin{cases}
 e^{t\lambda}\dfrac{t^{j-i}}{(j-i)!}, & j\ge i,\\
 0, & j<i .
\end{cases}
$$

**证明**

从 $J=\lambda I_d+N$ 出发。两个加数可交换，由 7.21，$e^{tJ}=e^{t\lambda}e^{tN}$。又因 $N^d=0$，$e^{tN}$ 的级数在 $k=d-1$ 截断。$N^k$ 只在第 $k$ 条超对角线上有 $1$（$k=0$ 为主对角线），故位置 $(i,j)$ 对应 $k=j-i$，得到元素公式。

<a id="r7-24"></a>

### Corollary 7.24 · 指数矩阵的谱与行列式

**RESULT + PROOF** · 讲义 78 页 / PDF 9

对 $A\in\mathbb C^{n\times n}$、$t\in\mathbb R$，

$$
\operatorname{Sp}(e^{tA})=\{e^{t\lambda}\mid\lambda\in\operatorname{Sp}(A)\},
\qquad \det(e^{tA})=e^{t\operatorname{tr}(A)}.
$$

**证明**

在 Jordan 基下按块计算 $e^{tA}$。由 7.23，每一块都上三角。若把 $A$ 的特征值按代数重数列为 $\lambda_1,\ldots,\lambda_n$，这些块的对角元就是 $e^{t\lambda_1},\ldots,e^{t\lambda_n}$，从而得到谱。将对角元相乘得到 $\det(e^{tA})=\prod_{j=1}^ne^{t\lambda_j}=e^{t\sum_j\lambda_j}=e^{t\operatorname{tr}(A)}$。换回原基时，谱与行列式都保持。

<a id="r7-25"></a>

### Theorem 7.25 · 常系数线性微分方程的初值问题

**RESULT + PROOF** · 讲义 78 页 / PDF 9

给定 $A\in\mathbb K^{n\times n}$、$y_0\in\mathbb K^n$，方程 $\dot y(t)=Ay(t)$ 和初值 $y(0)=y_0$ 在整个 $\mathbb R$ 上有唯一可微解 $y(t)=e^{tA}y_0$。

**证明**

1. **存在。** $e^{0A}y_0=y_0$，且由 7.21，$\frac{d}{dt}(e^{tA}y_0)=Ae^{tA}y_0$，所以该函数满足两项要求。
2. **唯一。** 取任意解 $y(t)$，乘以积分因子 $e^{-tA}$。因 $A$ 与 $e^{-tA}$ 可交换，

   $$
   \frac{d}{dt}\big(e^{-tA}y(t)\big)
   =-Ae^{-tA}y(t)+e^{-tA}Ay(t)=0.
   $$

   所以 $e^{-tA}y(t)$ 恒等于其初值 $y_0$。左乘 $e^{tA}$ 得 $y(t)=e^{tA}y_0$。

<a id="r7-27"></a>

### Corollary 7.27 · 所有解都趋于零的充要条件

**RESULT + PROOF** · 讲义 78–79 页 / PDF 9–10

对常系数方程 $\dot y=Ay$，

$$
\text{对每个初值都有 }y(t)\longrightarrow0\ (t\to+\infty)
\quad\Longleftrightarrow\quad
\operatorname{Re}\lambda<0\ \text{对 }A\text{ 的每个复特征值都成立}.
$$

**证明**

1. **充分性。** 在复数域取 Jordan 形。由 7.23，每个块指数的非零元素均为常数乘 $t^ke^{t\lambda}$。当 $\operatorname{Re}\lambda<0$ 时，$|t^ke^{t\lambda}|=t^ke^{t\operatorname{Re}\lambda}\to0$（$t\to+\infty$）。所有块都趋于零，乘回固定的 $S,S^{-1}$ 后 $e^{tA}\to0$，因此对所有 $y_0$ 都有 $e^{tA}y_0\to0$。
2. **必要性。** 若某个 $\operatorname{Re}\lambda\ge0$，取特征向量 $v\ne0$。因 $A^kv=\lambda^kv$，有 $e^{tA}v=e^{t\lambda}v$，其范数为 $e^{t\operatorname{Re}\lambda}\|v\|_2$，不会趋于零。这也说明不等式必须严格。
3. **若题目只允许实初值。** 实矩阵的上述 $v$ 可能是复向量。写 $v=u+iw$。若两个实初值 $u,w$ 的解都趋于零，则 $e^{tA}v=e^{tA}u+i e^{tA}w$ 也趋于零，矛盾。因此至少有一个实初值的解不衰减。

## 闭卷自测

先把答案遮住。每题串起同一讲的几个标注，计算量可以控制在纸上几行之内。

1. **Lecture 5。** 取 $A=\operatorname{diag}(4,2,1,0)$，$b=(8,6,2,5)^\top$。用秩至多为 $1$ 的矩阵逼近 $A$，在算子范数和 HS 范数下最小误差各是多少？再写出全部最小二乘解、唯一最小范数解和最小残差平方。
2. **Lecture 6。** 取 $A_a=\begin{pmatrix}a&1\\1&2\end{pmatrix}$。当 $a=0$ 时，能否不换行做 LU？写出一个 $P$ 使 $PA_0$ 能做 LU。当 $a=2$ 时，用两个顺序主子式求主元并判定正定性。
3. **Lecture 7。** 取 $A=J_2(-1)\oplus J_1(-1)$。特征值 $-1$ 的代数重数、几何重数各是多少？求 $P_A(X)$ 和 $e^{tA}$，并判断每个初值的解是否都趋于零。

### 自测答案

1. 保留奇异值 $4$。算子范数误差为 $2$，HS 范数误差为 $\sqrt{2^2+1^2}=\sqrt5$。最小二乘解为 $(2,3,2,s)^\top$，$s\in\mathbb C$。取 $s=0$ 得唯一最小范数解，残差为 $(0,0,0,5)^\top$，最小残差平方为 $25$。
2. $a=0$ 时 $\det A_0=-1$，但 $\Delta_1=0$，故不能不换行做 LU。取 $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，则 $PA_0=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ 已是上三角，可取 $L=I$、$U=PA_0$。$a=2$ 时 $\Delta_1=2,\Delta_2=3$，故 $d_1=2,d_2=3/2$。$A_2$ 实对称且两主元都为正，所以正定。
3. 块长为 $2,1$，因此代数重数为 $3$，几何重数为 $2$，$P_A(X)=(X+1)^2$。矩阵指数是

   $$
   e^{tA}=e^{-t}\begin{pmatrix}1&t&0\\0&1&0\\0&0&1\end{pmatrix}.
   $$

   每个初值的解都趋于零。唯一特征值的实部为 $-1$，而第一条超对角线上出现的 $t e^{-t}$ 同样趋于零。
