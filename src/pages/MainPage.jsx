import { useState, useEffect, useCallback } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { useAuth } from '../hooks/useAuth';
import { authAPI } from '../services/apiService';
import { Button } from '../components/common';

export const UserQRCodePage = () => {
    const [point, setPoint] = useState("");
    const [userData, setUserData] = useState({ id: "", gender: "", name: "", group: "" });
    const { logout } = useAuth();

    // 세션에서 user 데이터 불러오기
    useEffect(() => {
        const sessionData = sessionStorage.getItem('user');
        if (sessionData) {
            try {
                const parsed = JSON.parse(sessionData);
                setUserData({
                    id: parsed.id,
                    gender: parsed.gender,
                    name: parsed.name,
                    group: parsed.group
                });
            } catch (err) {
                console.error("세션 데이터 파싱 오류:", err);
            }
        }
    }, []);

    const fetchPoint = useCallback(async () => {
        if (!userData.id) return;

        try {
            const data = await authAPI.getUser(userData.id);
            console.log("불러오기 성공:", data);
            setPoint(data.point);
        } catch (error) {
            console.error("불러오기 실패:", error);
        }
    }, [userData.id]);

    // point 불러오기
    useEffect(() => {
        fetchPoint();
    }, [fetchPoint]);

    // QR 코드 데이터
    const qrData = JSON.stringify({ ...userData, point });

    const handleClickLogout = () => {
        window.alert('로그아웃 되었습니다');
        logout();
    };

    return (
        <div className="App">
            <nav style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                position: 'absolute',
                height: '72px',
                width: '100%',
                zIndex: '100',
                padding: '0 16px',
                color: 'white'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <i className="nes-icon trophy" />
                    <p style={{ margin: 0, fontWeight: 'bold' }}>
                        {userData.name} ({userData.gender})
                    </p>
                </div>
                <div style={{ fontWeight: 'bold' }}>{userData.group} 목장</div>
            </nav>
            <div className="App-body">
                <div className='Main-qr'>
                    <QRCodeCanvas className='Main-qr-box' value={qrData} size={200} />
                    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                        <i className="nes-icon coin" style={{ marginRight: 48 }}></i>
                        <h1>{point} P</h1>
                        <div style={{ marginLeft: '10px'}}>
                            <Button variant="primary" onClick={fetchPoint}>NEW</Button>
                        </div>
                    </div>
                </div>
                <Button onClick={handleClickLogout}>로그아웃</Button>
            </div>
        </div>
    );
};
