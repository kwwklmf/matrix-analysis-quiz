# Lecture 5–7 Quiz 复习 · 定义、结论与证明

三讲共 **37 个页边标注条目**。下面的编号可以直接点击。复习证明时，先只看标题和结论，在纸上写出推导，再对照英文证明检查每一步。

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

**Proof.** Since $x^*A^*Ax=\|Ax\|_2^2$, the Hermitian matrix $A^*A$ is positive semidefinite and $\ker(A^*A)=\ker A$. By the spectral theorem, there is an orthonormal basis $w_1,\ldots,w_m$ with $A^*Aw_j=\mu_jw_j$ and $\mu_1\ge\cdots\ge\mu_m\ge0$. Rank–nullity gives exactly $r$ positive eigenvalues. Set $\sigma_j=\sqrt{\mu_j}$ for $1\le j\le q$ and $v_j=Aw_j/\sigma_j$ for $1\le j\le r$. Then

$$
v_i^*v_j=\frac{w_i^*A^*Aw_j}{\sigma_i\sigma_j}
=\frac{\mu_j}{\sigma_i\sigma_j}w_i^*w_j=\delta_{ij}
\qquad(1\le i,j\le r).
$$

Extend $v_1,\ldots,v_r$ to an orthonormal basis of $\mathbb C^n$. For $j>r$, $\|Aw_j\|_2^2=\mu_j=0$. Hence $AW=V\Sigma$, where $W$ and $V$ have the respective basis vectors as columns and $\Sigma$ has the $\sigma_j$ on its rectangular diagonal and zeros elsewhere. As $W$ is unitary, $A=V\Sigma W^*$. For real $A$, the real spectral theorem and orthonormal completion over $\mathbb R$ give real orthogonal factors. ∎

<a id="r5-2"></a>

### Lemma 5.2 · 两个 Gram 矩阵的谱

**RESULT + PROOF** · 讲义 56 页 / PDF 2

$AA^*$ 与 $A^*A$ 的正特征值连同重数都是 $\sigma_1^2,\ldots,\sigma_r^2$。零特征值的重数分别为 $n-r$ 和 $m-r$。按讲义的排序，式 (5.2) 为

$$
\sigma_j(A)=\sqrt{\lambda_{m-j+1}(A^*A)}
=\sqrt{\lambda_{n-j+1}(AA^*)},\qquad 1\le j\le q.
$$

若 $n\le m$，则 $\chi_{A^*A}(t)=t^{m-n}\chi_{AA^*}(t)$，其中 $\chi_B(t)=\det(tI-B)$。

**Proof.** Substituting $A=V\Sigma W^*$ gives $AA^*=V(\Sigma\Sigma^*)V^*$ and $A^*A=W(\Sigma^*\Sigma)W^*$. The middle matrices are diagonal. Both have positive entries $\sigma_1^2,\ldots,\sigma_r^2$, followed by $n-r$ and $m-r$ zeros, respectively. Reading their eigenvalues in increasing order yields

$$
\lambda_{n-j+1}(AA^*)=\sigma_j^2=\lambda_{m-j+1}(A^*A),\qquad 1\le j\le q.
$$

Taking nonnegative square roots gives (5.2). Writing $g(t)=\prod_{j=1}^r(t-\sigma_j^2)$, we have $\chi_{AA^*}(t)=t^{n-r}g(t)$ and $\chi_{A^*A}(t)=t^{m-r}g(t)$. Thus $\chi_{A^*A}(t)=t^{m-n}\chi_{AA^*}(t)$ when $n\le m$. ∎

<a id="r5-4"></a>

### Proposition 5.4 · 正规矩阵的奇异值

**RESULT + PROOF** · 讲义 56 页 / PDF 2

设 $A\in\mathbb C^{n\times n}$ 正规，即 $A^*A=AA^*$。把特征值按代数重数列出，并按模从大到小重新编号，则 $\sigma_j(A)=|\lambda_j|$，$1\le j\le n$。

**Proof.** By Schur's theorem, $T=U^*AU$ is upper triangular for some unitary $U$. Since $A$ is normal, $T^*T=TT^*$. Comparing their $(1,1)$ entries gives

$$
|T_{11}|^2=\sum_{j=1}^{n}|T_{1j}|^2.
$$

Thus $T_{1j}=0$ for $j>1$, so $T$ is the direct sum of $[T_{11}]$ and a smaller normal upper triangular matrix. Induction on the size of the remaining block shows that $T$ is diagonal. Writing its diagonal entries as $\lambda_j$, we obtain $A^*A=U\operatorname{diag}(|\lambda_1|^2,\ldots,|\lambda_n|^2)U^*$. Lemma 5.2 now gives $\sigma_j(A)=|\lambda_j|$ after ordering by decreasing modulus, with multiplicities. ∎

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

**Proof.** Write $x=\sum_{j=1}^m\xi_jw_j$ and $y=\sum_{j=1}^n\eta_jv_j$. The SVD and its adjoint give

$$
Ax=\sum_{j=1}^r\sigma_j\xi_jv_j,\qquad
A^*y=\sum_{j=1}^r\sigma_j\eta_jw_j.
$$

Since $\sigma_j>0$ for $j\le r$, the first sum ranges over $\operatorname{span}(v_1,\ldots,v_r)$ and vanishes exactly when $\xi_1=\cdots=\xi_r=0$. Thus $\ker A=\operatorname{span}(w_{r+1},\ldots,w_m)$. The second sum gives $\operatorname{Im}(A^*)=\operatorname{span}(w_1,\ldots,w_r)$ and $\ker A^*=\operatorname{span}(v_{r+1},\ldots,v_n)$. Orthonormality of the two bases gives $\operatorname{Im}(A^*)=(\ker A)^\perp$ and $\ker A^*=\operatorname{Im}(A)^\perp$. Here the span of an empty family is $\{0\}$. ∎

<a id="r5-7"></a>

### Lemma 5.7 · 两种范数与奇异值

**RESULT + PROOF** · 讲义 57 页 / PDF 3

对任意酉矩阵 $U\in\mathbb C^{n\times n}$、$Z\in\mathbb C^{m\times m}$，有 $\|UAZ\|=\|A\|$、$\|UAZ\|_{\mathrm{HS}}=\|A\|_{\mathrm{HS}}$，并且

$$
\|A\|=\sigma_1(A),\qquad
\|A\|_{\mathrm{HS}}^2=\sum_{j=1}^{q}\sigma_j(A)^2. \tag{5.3}
$$

**Proof.** Since $U$ and $Z$ are unitary, $U$ preserves lengths and $Z$ maps the unit sphere onto itself. Hence $\|UAZ\|=\max_{\|x\|_2=1}\|AZx\|_2=\|A\|$. For the Hilbert–Schmidt norm, $\|B\|_{\mathrm{HS}}^2=\operatorname{tr}(B^*B)$ and cyclicity of the trace give

$$
\|UAZ\|_{\mathrm{HS}}^2
=\operatorname{tr}(Z^*A^*AZ)
=\operatorname{tr}(A^*A)=\|A\|_{\mathrm{HS}}^2.
$$

By these invariances it suffices to compute both norms of $\Sigma$. For any $y$, $\|\Sigma y\|_2^2=\sum_{j=1}^q\sigma_j^2|y_j|^2\le\sigma_1^2\|y\|_2^2$, with equality at $y=e_1$. Thus $\|\Sigma\|=\sigma_1$. Summing the squares of its entries gives $\|\Sigma\|_{\mathrm{HS}}^2=\sum_{j=1}^q\sigma_j^2$. ∎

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

**Proof.** The space of $n\times n$ matrices has dimension $n^2$, so $I,T,\ldots,T^{n^2}$ are linearly dependent. Let $d$ be the least index for which $T^d=\sum_{j=0}^{d-1}a_jT^j$. Then $1\le d\le n^2$ and $I,T,\ldots,T^{d-1}$ are linearly independent. If $a_0=0$, multiplication by $T^{-1}$ would give $T^{d-1}=\sum_{j=1}^{d-1}a_jT^{j-1}$, contradicting this independence. Hence $a_0\ne0$, and the same multiplication gives

$$
T^{-1}=\frac{1}{a_0}\left(T^{d-1}-\sum_{j=1}^{d-1}a_jT^{j-1}\right).
$$

The right-hand side is a polynomial in $T$ of degree at most $d-1\le n^2-1$. ∎

<a id="r6-2"></a>

### Lemma 6.2 · 三角矩阵的逆

**RESULT + PROOF** · 讲义 63 页 / PDF 2

若 $T$ 是可逆上三角矩阵，则 $T^{-1}$ 也是上三角矩阵。下三角情形同理。两种情形均有 $(T^{-1})_{ii}=1/t_{ii}$，所以单位三角矩阵求逆后仍是相同类型的单位三角矩阵。

**Proof.** By Lemma 6.1, $T^{-1}=p(T)$ for some polynomial $p$. Sums and products of upper triangular matrices are upper triangular, so $p(T)$ is upper triangular whenever $T$ is. The same argument applies to lower triangular matrices. Taking the $i$th diagonal entry of $TT^{-1}=I$ gives $t_{ii}(T^{-1})_{ii}=1$. Thus $(T^{-1})_{ii}=1/t_{ii}$, which equals $1$ whenever $t_{ii}=1$. ∎

<a id="d6-1"></a>

### Definition 6.1 · LU 分解

**DEF** · 讲义 63 页 / PDF 2

$A=LU$ 称为 LU 分解，其中 $L$ 下三角，$U$ 上三角。讲义默认采用**规范化 LU**，即要求 $\ell_{ii}=1$。在可逆情形，解 $Ax=b$ 的顺序是先解 $Ly=b$，再解 $Ux=y$。

**英文表述**　An LU decomposition is a factorization $A=LU$ with $L$ lower triangular and $U$ upper triangular. Under the course convention, $L$ has ones on its diagonal.

<a id="r6-3"></a>

### Theorem 6.3 · 不换行的 LU 何时存在且唯一

**RESULT + PROOF** · 讲义 63–64 页 / PDF 2–3

设 $A$ **可逆**。$A$ 存在不换行的 LU 分解，当且仅当 $\Delta_k\ne0$ 对 $k=1,\ldots,n$ 全部成立。存在时，取 $L$ 为单位下三角所得到的分解唯一。

**Proof.** *Necessity.* Suppose $A=LU$ with $L$ unit lower triangular and $U$ upper triangular. Since $A$ is invertible, both factors are invertible. Triangularity gives $A_{[k]}=L_{[k]}U_{[k]}$, hence $\Delta_k=\prod_{j=1}^k u_{jj}\ne0$ for every $k$.

*Sufficiency.* Assume all $\Delta_k\ne0$. We induct on $n$. For $n=1$, take $L=[1]$ and $U=A$. For $n>1$, write

$$
A=\begin{pmatrix}\alpha&r\\c&B\end{pmatrix},\qquad
\alpha=\Delta_1\ne0,\qquad S=B-cr/\alpha.
$$

Elimination in the first column of $A_{[k+1]}$ gives $\Delta_{k+1}=\alpha\det S_{[k]}$ for $1\le k<n$. Thus every leading principal minor of $S$ is nonzero. By induction $S=L_1U_1$ with $L_1$ unit lower triangular. Direct multiplication gives the required factorization

$$
A=\begin{pmatrix}1&0\\c/\alpha&L_1\end{pmatrix}
  \begin{pmatrix}\alpha&r\\0&U_1\end{pmatrix}.
$$

*Uniqueness.* If $LU=\widetilde L\widetilde U$ are two normalized factorizations, then $\widetilde L^{-1}L=\widetilde U U^{-1}$. This matrix is both unit lower triangular and upper triangular, hence it is $I$. Therefore $L=\widetilde L$ and $U=\widetilde U$. ∎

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

**Proof.** We induct on $n$. For $n=1$, take $P=L=[1]$ and $U=A$. For $n>1$, invertibility guarantees a nonzero entry in the first column. Choose a row permutation $P_1$ moving it to position $(1,1)$. With $\alpha\ne0$, $v=c/\alpha$, and $S=B-vr$, one elimination step gives

$$
P_1A=\begin{pmatrix}\alpha&r\\c&B\end{pmatrix}
=\begin{pmatrix}1&0\\v&I\end{pmatrix}
 \begin{pmatrix}\alpha&r\\0&S\end{pmatrix}.
$$

Since $\alpha\det S=\det(P_1A)\ne0$, $S$ is invertible. By induction there is a permutation $Q$ such that $QS=L_1U_1$, with $L_1$ unit lower triangular and $U_1$ invertible upper triangular. Put $P=\operatorname{diag}(1,Q)P_1$. Then

$$
PA=\begin{pmatrix}1&0\\Qv&L_1\end{pmatrix}
   \begin{pmatrix}\alpha&r\\0&U_1\end{pmatrix}.
$$

The first factor is unit lower triangular. The second is upper triangular with nonzero diagonal. With $PA=LU$, the system $Ax=b$ is solved by $Ly=Pb$ followed by $Ux=y$. ∎

## Lecture 7

记 $\mathbb K=\mathbb R$ 或 $\mathbb C$，$A\in\mathbb K^{n\times n}$，$\chi_A(X)=\det(XI_n-A)$。$P_A$ 是使 $P_A(A)=0$ 的最低次数首一多项式，称为最小多项式。代入多项式时常数 $1$ 对应 $I_n$。同一个矩阵的多项式彼此可交换，且 $(pq)(A)=p(A)q(A)$。

<a id="r7-1"></a>

### Proposition 7.1 · 多项式谱映射

**RESULT + PROOF** · 讲义 70 页 / PDF 1

对 $A\in\mathbb C^{n\times n}$、$p\in\mathbb C[X]$，有 $\operatorname{Sp}(p(A))=p(\operatorname{Sp}(A))$。更精确地，若按代数重数列出 $A$ 的特征值 $\lambda_1,\ldots,\lambda_n$，则 $p(A)$ 的特征值按重数恰为 $p(\lambda_1),\ldots,p(\lambda_n)$。不同 $\lambda$ 映到同一数值时，重数相加。实矩阵与实多项式也可在复数域中读谱。

**Proof.** By Schur's theorem, $A=UTU^*$ with $T$ upper triangular and diagonal entries $\lambda_1,\ldots,\lambda_n$. Each $T^k$ is upper triangular with diagonal entries $\lambda_j^k$. Thus $p(T)$ is upper triangular with diagonal entries $p(\lambda_j)$. Since $p(A)=Up(T)U^*$,

$$
\chi_{p(A)}(X)=\prod_{j=1}^n\bigl(X-p(\lambda_j)\bigr).
$$

Its roots are precisely the values $p(\lambda_j)$, with multiplicities added whenever values coincide. For a real matrix and polynomial, the same argument applies over $\mathbb C$. ∎

<a id="r7-2"></a>

### Theorem 7.2 · Cayley–Hamilton 定理

**RESULT + PROOF** · 讲义 71 页 / PDF 2

每个方阵都满足自己的特征多项式，即 $\chi_A(A)=0$。若 $\chi_A(X)=X^n+c_{n-1}X^{n-1}+\cdots+c_1X+c_0$，则

$$
A^n+c_{n-1}A^{n-1}+\cdots+c_1A+c_0I_n=0.
$$

**Proof.** Over $\mathbb C$, choose a Schur decomposition $A=UTU^*$ with diagonal entries $\lambda_1,\ldots,\lambda_n$. Let $F_0=\{0\}$ and $F_k=\operatorname{span}(e_1,\ldots,e_k)$. Upper triangularity gives $Te_j\in F_j$ and $Te_k-\lambda_ke_k\in F_{k-1}$. Hence $(T-\lambda_kI)F_k\subseteq F_{k-1}$.

Since $\chi_A(X)=\prod_{k=1}^n(X-\lambda_k)$, applying the factors from right to left gives

$$
\chi_A(T)F_n=(T-\lambda_1I)\cdots(T-\lambda_nI)F_n\subseteq F_0.
$$

As $F_n=\mathbb C^n$, $\chi_A(T)=0$ and $\chi_A(A)=U\chi_A(T)U^*=0$. The same identity holds for a real matrix by viewing it over $\mathbb C$. ∎

<a id="r7-3"></a>

### Corollary 7.3 · 最小多项式、唯一余式与降幂

**RESULT + PROOF** · 讲义 71 页 / PDF 2

记 $d=\deg P_A$。有 $P_A\mid\chi_A$，$1\le d\le n$，且两者在 $\mathbb C$ 上有相同的根集。每个 $p(A)$ 都唯一地写成 $r(A)$，其中 $r=0$ 或 $\deg r<d$。因此

$$
\mathbb K[A]=\{p(A)\mid p\in\mathbb K[X]\},\qquad
\text{一组基为 }I,A,\ldots,A^{d-1},\qquad \dim\mathbb K[A]=d.
$$

**Proof.** Put $d=\deg P_A$. For any polynomial $p$, division gives $p=qP_A+r$, where $r=0$ or $\deg r<d$. Evaluating at $A$ yields $p(A)=r(A)$. If $p(A)=0$, minimality of $P_A$ forces $r=0$. Thus $p(A)=0$ exactly when $P_A\mid p$. Cayley–Hamilton now gives $P_A\mid\chi_A$, so $d\le n$. Also $d\ge1$, since a nonzero constant evaluates to a nonzero multiple of $I$.

Divisibility shows that every root of $P_A$ is a root of $\chi_A$. Conversely, if $Av=\lambda v$ for $v\ne0$ over $\mathbb C$, then $0=P_A(A)v=P_A(\lambda)v$, so $P_A(\lambda)=0$.

If two such remainders give the same matrix, their difference annihilates $A$ and must be zero by minimality. Thus every $p(A)$ has a unique expansion in $I,A,\ldots,A^{d-1}$. These matrices form a basis of $\mathbb K[A]$, of dimension $d$. ∎

<a id="r7-6"></a>

### Lemma 7.6 · 两个互素因子的核分解

**RESULT + PROOF** · 讲义 72 页 / PDF 3

若 $p,q\in\mathbb K[X]$ 互素，则 $\ker(p(A)q(A))=\ker p(A)\oplus\ker q(A)$，且两个直和分量都在 $A$ 的作用下不变。

**Proof.** Since $p$ and $q$ are coprime, choose $u,v\in\mathbb K[X]$ with $up+vq=1$. For $x\in\ker(p(A)q(A))$, evaluating this identity gives

$$
x=v(A)q(A)x+u(A)p(A)x.
$$

All polynomials in $A$ commute. Applying $p(A)$ to the first summand gives zero, and applying $q(A)$ to the second gives zero. Conversely, $p(A)q(A)$ vanishes on both kernels. Their intersection is $\{0\}$, since the same Bézout identity gives $x=0$ whenever $p(A)x=q(A)x=0$. This proves the direct sum. Finally, $p(A)Ax=Ap(A)x$ implies that $\ker p(A)$ is $A$-invariant, and the same argument applies to $\ker q(A)$. ∎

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

**Proof.** Suppose $A$ is diagonalizable over $\mathbb K$ and let $\lambda_1,\ldots,\lambda_s$ be its distinct eigenvalues. The polynomial $g(X)=\prod_{i=1}^s(X-\lambda_i)$ vanishes on the diagonal form of $A$, so $g(A)=0$ and $P_A\mid g$. Each $\lambda_i$ is a root of $P_A$ by Corollary 7.3. Since both polynomials are monic, $P_A=g$.

Conversely, suppose $P_A(X)=\prod_{i=1}^s(X-\lambda_i)$ with distinct $\lambda_i\in\mathbb K$. These factors are pairwise coprime and their product annihilates $A$. Theorem 7.7 gives $\mathbb K^n=\bigoplus_{i=1}^s\ker(A-\lambda_iI)$. Combining bases of these eigenspaces gives an eigenbasis over $\mathbb K$, so $A$ is diagonalizable over $\mathbb K$. ∎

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

**Proof.** Work in a Jordan basis and fix $\lambda_i$. A block $J_d(\lambda_i)$ contributes $(X-\lambda_i)^d$ to $\chi_A$. Put $N=J_d(\lambda_i)-\lambda_iI$. Since $Ne_1=0$ and $Ne_j=e_{j-1}$ for $2\le j\le d$, we have $\ker N=\operatorname{span}(e_1)$, $N^d=0$, and $N^{d-1}\ne0$. Blocks for other eigenvalues are invertible after the same shift. Therefore

$$
\beta_i=\sum_{j=1}^{\alpha_i}d_{ij}=\dim G_{\lambda_i},
\qquad \dim E_{\lambda_i}=\alpha_i.
$$

On $J=J_d(\lambda_i)$, write a nonzero polynomial as $p(X)=(X-\lambda_i)^h g(X)$ with $g(\lambda_i)\ne0$. The upper triangular matrix $g(J)$ has nonzero diagonal $g(\lambda_i)$ and is invertible. Hence $p(J)=0$ exactly when $J_d(0)^h=0$, that is, when $h\ge d$. A polynomial annihilates $A$ exactly when it annihilates every block. The least possible exponent for each $\lambda_i$ is therefore $\max_j d_{ij}$, giving $P_A(X)=\prod_i(X-\lambda_i)^{\max_j d_{ij}}$. ∎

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

取 $d=2$，上式给出

$$
p(J_2(\lambda))=\begin{pmatrix}p(\lambda)&p'(\lambda)\\0&p(\lambda)\end{pmatrix}.
$$

**Proof.** Write the polynomial in powers of $X-\lambda$ as $p(X)=\sum_{k\ge 0}a_k(X-\lambda)^k$, where $a_k=p^{(k)}(\lambda)/k!$. Substituting $J=\lambda I_d+N$ and using $N^d=0$ gives

$$
p(J)=\sum_{k=0}^{d-1}a_kN^k
=\sum_{k=0}^{d-1}\frac{p^{(k)}(\lambda)}{k!}N^k.
$$

For $0\le k<d$, $N^k$ has ones on the $k$th superdiagonal and zeros elsewhere, with $k=0$ denoting the main diagonal. These $d$ matrices are linearly independent. Thus $p(J)=0$ if and only if $a_0=\cdots=a_{d-1}=0$, which is equivalent to $(X-\lambda)^d\mid p(X)$. ∎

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

**Proof.** For every $k\ge0$, $(S^{-1}AS)^k=S^{-1}A^kS$, and the $k$th power of a block diagonal matrix is the block diagonal matrix of the $k$th powers. Summing the exponential series gives the similarity and block diagonal identities.

If $AB=BA$, absolute convergence allows us to group the product of the two exponential series by total degree. The binomial theorem then gives

$$
e^Ae^B=\sum_{m=0}^{\infty}\sum_{k=0}^m
\frac{A^k B^{m-k}}{k!(m-k)!}
=\sum_{m=0}^{\infty}\frac{(A+B)^m}{m!}=e^{A+B}.
$$

Interchanging $A$ and $B$ gives $e^Be^A=e^{A+B}$. Since $tA$ and $uA$ commute, $e^{tA}e^{uA}=e^{(t+u)A}$. Taking $u=-t$ gives $(e^{tA})^{-1}=e^{-tA}$.

On $|t|\le T$, the norm of the derivative of the $k$th term, for $k\ge1$, is bounded by $T^{k-1}\|A\|^k/(k-1)!$. These bounds sum to $\|A\|e^{T\|A\|}$, so the derivative series converges uniformly there. Termwise differentiation gives

$$
\frac{d}{dt}e^{tA}
=\sum_{k=1}^{\infty}\frac{t^{k-1}A^k}{(k-1)!}=Ae^{tA}=e^{tA}A,
$$

where the last equality follows because $A$ commutes with every power of $A$. ∎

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

**Proof.** Write $J=\lambda I_d+N$, where $N=J_d(0)$. The two summands commute and $N^d=0$. Hence

$$
e^{tJ}=e^{t\lambda I_d}e^{tN}
=e^{t\lambda}\sum_{k=0}^{d-1}\frac{t^k}{k!}N^k.
$$

The matrix $N^k$ has ones on the $k$th superdiagonal and zeros elsewhere, with $N^0=I_d$. If $j\ge i$, only $k=j-i$ contributes to entry $(i,j)$, giving $e^{t\lambda}t^{j-i}/(j-i)!$. If $j<i$, every term at that entry is zero. ∎

<a id="r7-24"></a>

### Corollary 7.24 · 指数矩阵的谱与行列式

**RESULT + PROOF** · 讲义 78 页 / PDF 9

对 $A\in\mathbb C^{n\times n}$、$t\in\mathbb R$，

$$
\operatorname{Sp}(e^{tA})=\{e^{t\lambda}\mid\lambda\in\operatorname{Sp}(A)\},
\qquad \det(e^{tA})=e^{t\operatorname{tr}(A)}.
$$

**Proof.** Write $A=SJS^{-1}$ in Jordan form, and list its eigenvalues $\lambda_1,\ldots,\lambda_n$ with algebraic multiplicity. Then $e^{tA}=Se^{tJ}S^{-1}$. By Proposition 7.23, $e^{tJ}$ is upper triangular with diagonal entries $e^{t\lambda_1},\ldots,e^{t\lambda_n}$. These are the eigenvalues of $e^{tA}$, counted with multiplicity. Their product gives

$$
\det(e^{tA})=\prod_{j=1}^n e^{t\lambda_j}
=e^{t\sum_{j=1}^n\lambda_j}=e^{t\operatorname{tr}(A)},
$$

since $\operatorname{tr}(A)=\operatorname{tr}(J)=\sum_{j=1}^n\lambda_j$. ∎

<a id="r7-25"></a>

### Theorem 7.25 · 常系数线性微分方程的初值问题

**RESULT + PROOF** · 讲义 78 页 / PDF 9

给定 $A\in\mathbb K^{n\times n}$、$y_0\in\mathbb K^n$，方程 $\dot y(t)=Ay(t)$ 和初值 $y(0)=y_0$ 在整个 $\mathbb R$ 上有唯一可微解 $y(t)=e^{tA}y_0$。

**Proof.** *Existence.* Set $y(t)=e^{tA}y_0$ for $t\in\mathbb R$. Then $y(0)=Iy_0=y_0$ and, by Proposition 7.21, $y'(t)=Ae^{tA}y_0=Ay(t)$.

*Uniqueness.* Let $z$ be any solution with $z(0)=y_0$. Since $A$ commutes with $e^{-tA}$,

$$
\frac{d}{dt}\bigl(e^{-tA}z(t)\bigr)
=-Ae^{-tA}z(t)+e^{-tA}Az(t)=0.
$$

Thus $e^{-tA}z(t)$ is constant and equals its value $y_0$ at $t=0$. Multiplying by $e^{tA}$ gives $z(t)=e^{tA}y_0$. ∎

<a id="r7-27"></a>

### Corollary 7.27 · 所有解都趋于零的充要条件

**RESULT + PROOF** · 讲义 78–79 页 / PDF 9–10

对常系数方程 $\dot y=Ay$，

$$
\text{对每个初值都有 }y(t)\longrightarrow0\ (t\to+\infty)
\quad\Longleftrightarrow\quad
\operatorname{Re}\lambda<0\ \text{对 }A\text{ 的每个复特征值都成立}.
$$

**Proof.** *Sufficiency.* Suppose every eigenvalue of $A$ has negative real part. Take a Jordan form $A=SJS^{-1}$ over $\mathbb C$. By Proposition 7.23, each nonzero entry of $e^{tJ}$ is a constant multiple of $t^ke^{t\lambda}$ for some $k\ge0$ and some eigenvalue $\lambda$. As $t\to+\infty$, its modulus tends to zero because $t^ke^{t\operatorname{Re}\lambda}\to0$. Hence $e^{tA}=Se^{tJ}S^{-1}\to0$, and $y(t)=e^{tA}y_0\to0$ for every $y_0$.

*Necessity.* Suppose $Av=\lambda v$ for some $v\ne0$ with $\operatorname{Re}\lambda\ge0$. Since $A^kv=\lambda^kv$, the exponential series gives $e^{tA}v=e^{t\lambda}v$. Its norm $e^{t\operatorname{Re}\lambda}\|v\|_2$ does not tend to zero. If $A$ is real and only real initial data are allowed, write $v=u+iw$ with $u,w\in\mathbb R^n$. If both $e^{tA}u$ and $e^{tA}w$ tended to zero, then so would their combination $e^{tA}v$, a contradiction. Thus decay for every initial value implies $\operatorname{Re}\lambda<0$ for every eigenvalue. ∎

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
