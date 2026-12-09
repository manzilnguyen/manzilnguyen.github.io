## The Classic Production ML Surprise

Many Machine Learning projects post **97–99%** test accuracy during training yet crumble once deployed on live data. Most failures trace back not to weak neural architectures, but to **Bias–Variance trade-offs, Data Leakage, mismatched metrics, and Data Drift**.

## 1. Bias–Variance & Generalization

The goal of ML is **generalization** to unseen inputs, not memorizing the training split:

- **High Bias (Underfitting):** Model is too constrained or lacks informative features — errors stay high on both train and validation.
- **High Variance (Overfitting):** Model memorizes training noise — near-perfect training score but degrading validation loss.

Always inspect learning curves first. Before reaching for a heavier model, fix data quality, add regularization (dropout, weight decay), or apply early stopping.

## 2. Data Leakage: The Silent Benchmark Killer

**Data Leakage** happens when validation/test information leaks into training, creating inflated offline metrics that evaporate in production:

1. **Preprocessing before splitting:** Fitting `StandardScaler`, imputers, or oversampling (`SMOTE`) on the full dataset before `train_test_split`. Always wrap preprocessing inside a `Pipeline` fit strictly on `X_train`.
2. **Video & Temporal Leakage:** Randomly splitting frames from the same video clip puts near-identical frames in both train and test. Always split by **video / subject / location (Group Split)** or **chronological timestamp (Time Split)**.
3. **Target Leakage:** Including features that are only recorded *after* the outcome occurs.

```python
# CORRECT: Fit preprocessing strictly inside the training split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier

pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("model", RandomForestClassifier(random_state=42))
])
pipe.fit(X_train, y_train)
score = pipe.score(X_test, y_test)
```

## 3. Pick Metrics That Reflect Real Error Costs

Plain **Accuracy** fails dramatically on imbalanced datasets (e.g., 99% normal traffic vs. 1% threats). Align metrics with real consequences:

- Prioritize **Recall** when missed positives are costly (medical screening, weapon/accident alerts, intrusion detection).
- Prioritize **Precision** when false alarms hurt trust or block legitimate users.
- Track **PR-AUC, F1, Confusion Matrices**, or **mAP@50:95** for object detection.

## 4. Expect Data Drift After Launch

Real-world distributions shift over time — changing camera lighting, seasonal user trends, or new vocabulary (**Covariate Shift** and **Concept Drift**). Production ML systems log confidence distributions, flag low-confidence slices for human labeling, and re-evaluate regularly on fresh data.

> Clean splits, leak-free pipelines, and cost-aware metrics matter far more in production than chasing an extra 0.5% on a toy benchmark.
