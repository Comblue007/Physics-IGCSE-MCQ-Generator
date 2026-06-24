#include <bits/stdc++.h>
using namespace std;
#define all(x) (x).begin(), (x).end()
#define ll long long
#define int long long
#define f first
#define s second
#define pb push_back
#define mp make_pair

void setIO(string s = "") {     
    ios::sync_with_stdio(false);
    cin.tie(NULL);
    cout.tie(NULL);

    if (!s.empty()) {
        freopen((s + ".in").c_str(), "r", stdin);
        freopen((s + ".out").c_str(), "w", stdout);
    }
}

struct seg{
    vector<ll> a;
    vector<ll> tree;
    ll len;

    seg(vector<ll> ar){
        len=ar.size();  
        a=ar;
        tree.resize(len*4);
        build(0, 0, len-1);
    }
    void build(ll treeIdx, ll l, ll r){
        if(l==r){
            tree[treeIdx]=a[l];
            return;   
        }
        ll mid=(l+r)/2;
        build(treeIdx*2+1, l, mid);
        build(treeIdx*2+2, mid+1, r);
        tree[treeIdx]=tree[treeIdx*2+1]+tree[treeIdx*2+2];
    }
    void update(ll treeIdx, ll l, ll r, ll pos, ll val){
        if(l==r){
            tree[treeIdx]=val;
            a[pos]=val;
            return;
        }
        ll mid=(l+r)/2;
        if(pos<=mid){
            update(treeIdx*2+1, l, mid, pos, val);
        }else update(treeIdx*2+2, mid+1, r, pos, val);

        tree[treeIdx]=tree[treeIdx*2+1]+tree[treeIdx*2+2];
    }
    void update(ll pos, ll val){
        update(0, 0, len-1, pos, val);
    }

    ll query(ll treeIdx, ll l, ll r, ll ql, ll qr){
        if(l>qr || r<ql) return 0;
        if(l>=ql && r<=qr) return tree[treeIdx];
        ll mid=(l+r)/2;
        ll sum1=query(treeIdx*2+1, l, mid, ql, qr);
        ll sum2=query(treeIdx*2+2, mid+1, r, ql, qr);
        return sum1+sum2;
    }
    ll query(ll ql, ll qr){
        return query(0, 0, len-1, ql, qr);
    }

};

signed main() {
    setIO(); // or setIO("file")
    ll n, q;
    cin>>n>>q;
    vector<ll> v(n);
    for(int i=0;i<n;i++){
        cin>>v[i];
    }
    seg st(v);
    while(q--){
        ll type; cin>>type;
        if(type==1){
            ll k, u;
            cin>>k>>u;
            k--;
            st.update(k, u);
        }else{
            ll l, r;
            cin>>l>>r;
            l--, r--;
            cout<<st.query(l, r)<<"\n";
        }
    }

}
