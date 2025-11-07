import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from '../services/apiService';
import { Layout, Button } from '../components/common';
import { ROUTES } from '../constants/routes';

export const AdminListPage = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const data = await authAPI.getUsers();
      setUsers(Array.isArray(data) ? data : data?.users ?? []);
      setError(null);
    } catch (err) {
      console.error("불러오기 실패:", err);
      setError("유저 목록을 불러오지 못했습니다.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <Layout>
      <div className="Admin-list">
        <div className="nes-table-responsive">
          <table className="nes-table is-bordered is-centered">
            <thead>
              <tr>
                <th>아이디(Email)</th>
                <th>이름(Name)</th>
                <th>목장(Group)</th>
                <th>성별(Gender)</th>
                <th>포인트(Point)</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={5}>불러오는 중...</td>
                </tr>
              )}

              {error && !loading && (
                <tr>
                  <td colSpan={5}>{error}</td>
                </tr>
              )}

              {!loading && !error && users.length === 0 && (
                <tr>
                  <td colSpan={5}>등록된 사용자가 없습니다.</td>
                </tr>
              )}

              {!loading && !error && users.map((u, idx) => {
                const email  = u.email  ?? u.Email  ?? "";
                const name   = u.name   ?? u.Name   ?? "";
                const group  = u.group  ?? u.Group  ?? "";
                const gender = u.gender ?? u.Gender ?? "";
                const point  = u.point  ?? u.Point  ?? 0;

                return (
                  <tr key={u.id ?? u.ID ?? idx}>
                    <td>{email}</td>
                    <td>{name}</td>
                    <td>{group}</td>
                    <td>{gender}</td>
                    <td>{point}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <Button
            onClick={() => navigate(ROUTES.ADMIN)}
            style={{ marginTop: 12, marginRight: 12 }}
          >
            QR스캔 페이지로
          </Button>
          <Button onClick={fetchUsers} style={{ marginTop: 12 }}>
            새로고침
          </Button>
        </div>
      </div>
    </Layout>
  );
};
