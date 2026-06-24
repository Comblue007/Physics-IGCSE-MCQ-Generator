#include <bits/stdc++.h>
using namespace std;

#define ll long long

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    ll H, W, a, b;
    cin >> H >> W;   // room
    cin >> a >> b;   // table

    ll ans = 0;

    // all normal
    ans = max(ans, (H / a) * (W / b));

    // all rotated
    ans = max(ans, (H / b) * (W / a));

    // normal + leftover height strip rotated
    {
        ll cnt = (H / a) * (W / b);
        ll remH = H % a;
        cnt += (remH / b) * (W / a);
        ans = max(ans, cnt);
    }

    // normal + leftover width strip rotated
    {
        ll cnt = (H / a) * (W / b);
        ll remW = W % b;
        cnt += (remW / a) * (H / b);
        ans = max(ans, cnt);
    }

    // rotated + leftover height strip normal
    {
        ll cnt = (H / b) * (W / a);
        ll remH = H % b;
        cnt += (remH / a) * (W / b);
        ans = max(ans, cnt);
    }

    // rotated + leftover width strip normal
    {
        ll cnt = (H / b) * (W / a);
        ll remW = W % a;
        cnt += (remW / b) * (H / a);
        ans = max(ans, cnt);
    }

    cout << ans << '\n';

    return 0;
}